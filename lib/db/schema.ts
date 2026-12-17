import { pgTable, text, timestamp, boolean, serial, integer, date, doublePrecision } from 'drizzle-orm/pg-core'

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  role: text('role').notNull().default('user'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const businesses = pgTable('businesses', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  ownerId: text('ownerId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const businessMembers = pgTable('businessMembers', {
  businessId: integer('businessId')
    .notNull()
    .references(() => businesses.id, { onDelete: 'cascade' }),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  role: text('role').notNull().default('user'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

export const employees = pgTable('employees', {
  id: serial('id').primaryKey(),
  businessId: integer('businessId')
    .notNull()
    .references(() => businesses.id, { onDelete: 'cascade' }),
  fullName: text('fullName').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  position: text('position').notNull(),
  department: text('department').notNull(),
  salary: integer('salary').notNull().default(0),
  status: text('status').notNull().default('active'),
  hiredAt: date('hiredAt').notNull().defaultNow(),
  createdBy: text('createdBy').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const attendance = pgTable('attendance', {
  id: serial('id').primaryKey(),
  employeeId: integer('employeeId')
    .notNull()
    .references(() => employees.id, { onDelete: 'cascade' }),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  clockIn: timestamp('clockIn').notNull().defaultNow(),
  clockOut: timestamp('clockOut'),
  inLat: doublePrecision('inLat').notNull(),
  inLng: doublePrecision('inLng').notNull(),
  inAccuracy: doublePrecision('inAccuracy').notNull(),
  outLat: doublePrecision('outLat'),
  outLng: doublePrecision('outLng'),
  outAccuracy: doublePrecision('outAccuracy'),
})

export type Employee = typeof employees.$inferSelect
