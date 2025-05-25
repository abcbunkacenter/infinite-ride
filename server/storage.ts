import {
  users,
  vehicles,
  bookings,
  invitations,
  reviews,
  pointsTransactions,
  type User,
  type UpsertUser,
  type Vehicle,
  type InsertVehicle,
  type Booking,
  type InsertBooking,
  type Invitation,
  type InsertInvitation,
  type Review,
  type InsertReview,
  type PointsTransaction,
  type InsertPointsTransaction,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc, gte, lte, ilike, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Invitation operations
  createInvitation(invitation: InsertInvitation): Promise<Invitation>;
  getInvitationByCode(code: string): Promise<Invitation | undefined>;
  useInvitation(code: string, inviteeId: string): Promise<Invitation>;
  getInvitationsByInviter(inviterId: string): Promise<Invitation[]>;
  
  // Vehicle operations
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  getVehiclesByOwner(ownerId: string): Promise<Vehicle[]>;
  getAvailableVehicles(): Promise<Vehicle[]>;
  getVehicle(id: number): Promise<Vehicle | undefined>;
  updateVehicle(id: number, updates: Partial<InsertVehicle>): Promise<Vehicle>;
  
  // Booking operations
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookingsByMember(memberId: string): Promise<Booking[]>;
  getBookingsByVehicle(vehicleId: number): Promise<Booking[]>;
  getBookingsByOwner(ownerId: string): Promise<Booking[]>;
  updateBookingStatus(id: number, status: string): Promise<Booking>;
  
  // Review operations
  createReview(review: InsertReview): Promise<Review>;
  getReviewsByVehicle(vehicleId: number): Promise<Review[]>;
  getReviewsByUser(userId: string): Promise<Review[]>;
  
  // Points operations
  addPointsTransaction(transaction: InsertPointsTransaction): Promise<PointsTransaction>;
  getUserPoints(userId: string): Promise<number>;
  getPointsTransactions(userId: string): Promise<PointsTransaction[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Invitation operations
  async createInvitation(invitation: InsertInvitation): Promise<Invitation> {
    const [newInvitation] = await db
      .insert(invitations)
      .values(invitation)
      .returning();
    return newInvitation;
  }

  async getInvitationByCode(code: string): Promise<Invitation | undefined> {
    const [invitation] = await db
      .select()
      .from(invitations)
      .where(eq(invitations.code, code));
    return invitation;
  }

  async useInvitation(code: string, inviteeId: string): Promise<Invitation> {
    const [invitation] = await db
      .update(invitations)
      .set({
        inviteeId,
        isUsed: true,
        currentUses: sql`${invitations.currentUses} + 1`,
        usedAt: new Date(),
      })
      .where(eq(invitations.code, code))
      .returning();
    return invitation;
  }

  async getInvitationsByInviter(inviterId: string): Promise<Invitation[]> {
    return await db
      .select()
      .from(invitations)
      .where(eq(invitations.inviterId, inviterId))
      .orderBy(desc(invitations.createdAt));
  }

  // Vehicle operations
  async createVehicle(vehicle: InsertVehicle): Promise<Vehicle> {
    const [newVehicle] = await db
      .insert(vehicles)
      .values(vehicle)
      .returning();
    return newVehicle;
  }

  async getVehiclesByOwner(ownerId: string): Promise<Vehicle[]> {
    return await db
      .select()
      .from(vehicles)
      .where(and(eq(vehicles.ownerId, ownerId), eq(vehicles.isActive, true)))
      .orderBy(desc(vehicles.createdAt));
  }

  async getAvailableVehicles(): Promise<Vehicle[]> {
    return await db
      .select()
      .from(vehicles)
      .where(and(eq(vehicles.isAvailable, true), eq(vehicles.isActive, true)))
      .orderBy(desc(vehicles.rating), desc(vehicles.createdAt));
  }

  async getVehicle(id: number): Promise<Vehicle | undefined> {
    const [vehicle] = await db
      .select()
      .from(vehicles)
      .where(eq(vehicles.id, id));
    return vehicle;
  }

  async updateVehicle(id: number, updates: Partial<InsertVehicle>): Promise<Vehicle> {
    const [vehicle] = await db
      .update(vehicles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(vehicles.id, id))
      .returning();
    return vehicle;
  }

  // Booking operations
  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db
      .insert(bookings)
      .values(booking)
      .returning();
    return newBooking;
  }

  async getBookingsByMember(memberId: string): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(eq(bookings.memberId, memberId))
      .orderBy(desc(bookings.createdAt));
  }

  async getBookingsByVehicle(vehicleId: number): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(eq(bookings.vehicleId, vehicleId))
      .orderBy(desc(bookings.startDate));
  }

  async getBookingsByOwner(ownerId: string): Promise<Booking[]> {
    return await db
      .select({
        id: bookings.id,
        vehicleId: bookings.vehicleId,
        memberId: bookings.memberId,
        startDate: bookings.startDate,
        endDate: bookings.endDate,
        totalAmount: bookings.totalAmount,
        status: bookings.status,
        notes: bookings.notes,
        createdAt: bookings.createdAt,
        updatedAt: bookings.updatedAt,
        vehicleMake: vehicles.make,
        vehicleModel: vehicles.model,
      })
      .from(bookings)
      .innerJoin(vehicles, eq(bookings.vehicleId, vehicles.id))
      .where(eq(vehicles.ownerId, ownerId))
      .orderBy(desc(bookings.startDate));
  }

  async updateBookingStatus(id: number, status: string): Promise<Booking> {
    const [booking] = await db
      .update(bookings)
      .set({ status, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();
    return booking;
  }

  // Review operations
  async createReview(review: InsertReview): Promise<Review> {
    const [newReview] = await db
      .insert(reviews)
      .values(review)
      .returning();
    return newReview;
  }

  async getReviewsByVehicle(vehicleId: number): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.vehicleId, vehicleId))
      .orderBy(desc(reviews.createdAt));
  }

  async getReviewsByUser(userId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.revieweeId, userId))
      .orderBy(desc(reviews.createdAt));
  }

  // Points operations
  async addPointsTransaction(transaction: InsertPointsTransaction): Promise<PointsTransaction> {
    const [newTransaction] = await db
      .insert(pointsTransactions)
      .values(transaction)
      .returning();
    
    // Update user's total points
    await db
      .update(users)
      .set({
        totalPoints: sql`${users.totalPoints} + ${transaction.points}`,
        updatedAt: new Date(),
      })
      .where(eq(users.id, transaction.userId));
    
    return newTransaction;
  }

  async getUserPoints(userId: string): Promise<number> {
    const [user] = await db
      .select({ totalPoints: users.totalPoints })
      .from(users)
      .where(eq(users.id, userId));
    return user?.totalPoints || 0;
  }

  async getPointsTransactions(userId: string): Promise<PointsTransaction[]> {
    return await db
      .select()
      .from(pointsTransactions)
      .where(eq(pointsTransactions.userId, userId))
      .orderBy(desc(pointsTransactions.createdAt));
  }
}

export const storage = new DatabaseStorage();
