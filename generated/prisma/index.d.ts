
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Post
 * 
 */
export type Post = $Result.DefaultSelection<Prisma.$PostPayload>
/**
 * Model Account
 * 
 */
export type Account = $Result.DefaultSelection<Prisma.$AccountPayload>
/**
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model VerificationToken
 * 
 */
export type VerificationToken = $Result.DefaultSelection<Prisma.$VerificationTokenPayload>
/**
 * Model StudentProfile
 * 
 */
export type StudentProfile = $Result.DefaultSelection<Prisma.$StudentProfilePayload>
/**
 * Model EmployerProfile
 * 
 */
export type EmployerProfile = $Result.DefaultSelection<Prisma.$EmployerProfilePayload>
/**
 * Model Company
 * 
 */
export type Company = $Result.DefaultSelection<Prisma.$CompanyPayload>
/**
 * Model Event
 * 
 */
export type Event = $Result.DefaultSelection<Prisma.$EventPayload>
/**
 * Model CompanyTimeSlot
 * 
 */
export type CompanyTimeSlot = $Result.DefaultSelection<Prisma.$CompanyTimeSlotPayload>
/**
 * Model StudentRegistration
 * 
 */
export type StudentRegistration = $Result.DefaultSelection<Prisma.$StudentRegistrationPayload>
/**
 * Model StudentSlotBooking
 * 
 */
export type StudentSlotBooking = $Result.DefaultSelection<Prisma.$StudentSlotBookingPayload>
/**
 * Model SponsorshipHold
 * 
 */
export type SponsorshipHold = $Result.DefaultSelection<Prisma.$SponsorshipHoldPayload>
/**
 * Model Sponsorship
 * 
 */
export type Sponsorship = $Result.DefaultSelection<Prisma.$SponsorshipPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  STUDENT: 'STUDENT',
  EMPLOYER: 'EMPLOYER',
  ADMIN: 'ADMIN'
};

export type Role = (typeof Role)[keyof typeof Role]


export const SponsorshipTier: {
  SILVER: 'SILVER',
  GOLD: 'GOLD',
  PLATINUM: 'PLATINUM'
};

export type SponsorshipTier = (typeof SponsorshipTier)[keyof typeof SponsorshipTier]


export const HoldStatus: {
  HOLD: 'HOLD',
  EXPIRED: 'EXPIRED',
  CONVERTED: 'CONVERTED'
};

export type HoldStatus = (typeof HoldStatus)[keyof typeof HoldStatus]


export const StudentRegistrationMode: {
  AUTO: 'AUTO',
  FORCE_OPEN: 'FORCE_OPEN',
  FORCE_CLOSED: 'FORCE_CLOSED'
};

export type StudentRegistrationMode = (typeof StudentRegistrationMode)[keyof typeof StudentRegistrationMode]


export const CompanySlotKind: {
  BOOKABLE: 'BOOKABLE',
  BREAK: 'BREAK'
};

export type CompanySlotKind = (typeof CompanySlotKind)[keyof typeof CompanySlotKind]


export const EmployerApprovalStatus: {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED'
};

export type EmployerApprovalStatus = (typeof EmployerApprovalStatus)[keyof typeof EmployerApprovalStatus]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type SponsorshipTier = $Enums.SponsorshipTier

export const SponsorshipTier: typeof $Enums.SponsorshipTier

export type HoldStatus = $Enums.HoldStatus

export const HoldStatus: typeof $Enums.HoldStatus

export type StudentRegistrationMode = $Enums.StudentRegistrationMode

export const StudentRegistrationMode: typeof $Enums.StudentRegistrationMode

export type CompanySlotKind = $Enums.CompanySlotKind

export const CompanySlotKind: typeof $Enums.CompanySlotKind

export type EmployerApprovalStatus = $Enums.EmployerApprovalStatus

export const EmployerApprovalStatus: typeof $Enums.EmployerApprovalStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Posts
 * const posts = await prisma.post.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Posts
   * const posts = await prisma.post.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.post`: Exposes CRUD operations for the **Post** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Posts
    * const posts = await prisma.post.findMany()
    * ```
    */
  get post(): Prisma.PostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.account`: Exposes CRUD operations for the **Account** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Accounts
    * const accounts = await prisma.account.findMany()
    * ```
    */
  get account(): Prisma.AccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.verificationToken`: Exposes CRUD operations for the **VerificationToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VerificationTokens
    * const verificationTokens = await prisma.verificationToken.findMany()
    * ```
    */
  get verificationToken(): Prisma.VerificationTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.studentProfile`: Exposes CRUD operations for the **StudentProfile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StudentProfiles
    * const studentProfiles = await prisma.studentProfile.findMany()
    * ```
    */
  get studentProfile(): Prisma.StudentProfileDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.employerProfile`: Exposes CRUD operations for the **EmployerProfile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EmployerProfiles
    * const employerProfiles = await prisma.employerProfile.findMany()
    * ```
    */
  get employerProfile(): Prisma.EmployerProfileDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.company`: Exposes CRUD operations for the **Company** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Companies
    * const companies = await prisma.company.findMany()
    * ```
    */
  get company(): Prisma.CompanyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.event`: Exposes CRUD operations for the **Event** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Events
    * const events = await prisma.event.findMany()
    * ```
    */
  get event(): Prisma.EventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.companyTimeSlot`: Exposes CRUD operations for the **CompanyTimeSlot** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CompanyTimeSlots
    * const companyTimeSlots = await prisma.companyTimeSlot.findMany()
    * ```
    */
  get companyTimeSlot(): Prisma.CompanyTimeSlotDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.studentRegistration`: Exposes CRUD operations for the **StudentRegistration** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StudentRegistrations
    * const studentRegistrations = await prisma.studentRegistration.findMany()
    * ```
    */
  get studentRegistration(): Prisma.StudentRegistrationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.studentSlotBooking`: Exposes CRUD operations for the **StudentSlotBooking** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StudentSlotBookings
    * const studentSlotBookings = await prisma.studentSlotBooking.findMany()
    * ```
    */
  get studentSlotBooking(): Prisma.StudentSlotBookingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sponsorshipHold`: Exposes CRUD operations for the **SponsorshipHold** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SponsorshipHolds
    * const sponsorshipHolds = await prisma.sponsorshipHold.findMany()
    * ```
    */
  get sponsorshipHold(): Prisma.SponsorshipHoldDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sponsorship`: Exposes CRUD operations for the **Sponsorship** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sponsorships
    * const sponsorships = await prisma.sponsorship.findMany()
    * ```
    */
  get sponsorship(): Prisma.SponsorshipDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Post: 'Post',
    Account: 'Account',
    Session: 'Session',
    User: 'User',
    VerificationToken: 'VerificationToken',
    StudentProfile: 'StudentProfile',
    EmployerProfile: 'EmployerProfile',
    Company: 'Company',
    Event: 'Event',
    CompanyTimeSlot: 'CompanyTimeSlot',
    StudentRegistration: 'StudentRegistration',
    StudentSlotBooking: 'StudentSlotBooking',
    SponsorshipHold: 'SponsorshipHold',
    Sponsorship: 'Sponsorship'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "post" | "account" | "session" | "user" | "verificationToken" | "studentProfile" | "employerProfile" | "company" | "event" | "companyTimeSlot" | "studentRegistration" | "studentSlotBooking" | "sponsorshipHold" | "sponsorship"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Post: {
        payload: Prisma.$PostPayload<ExtArgs>
        fields: Prisma.PostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          findFirst: {
            args: Prisma.PostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          findMany: {
            args: Prisma.PostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          create: {
            args: Prisma.PostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          createMany: {
            args: Prisma.PostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          delete: {
            args: Prisma.PostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          update: {
            args: Prisma.PostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          deleteMany: {
            args: Prisma.PostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PostUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          upsert: {
            args: Prisma.PostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          aggregate: {
            args: Prisma.PostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePost>
          }
          groupBy: {
            args: Prisma.PostGroupByArgs<ExtArgs>
            result: $Utils.Optional<PostGroupByOutputType>[]
          }
          count: {
            args: Prisma.PostCountArgs<ExtArgs>
            result: $Utils.Optional<PostCountAggregateOutputType> | number
          }
        }
      }
      Account: {
        payload: Prisma.$AccountPayload<ExtArgs>
        fields: Prisma.AccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findFirst: {
            args: Prisma.AccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findMany: {
            args: Prisma.AccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          create: {
            args: Prisma.AccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          createMany: {
            args: Prisma.AccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          delete: {
            args: Prisma.AccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          update: {
            args: Prisma.AccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          deleteMany: {
            args: Prisma.AccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          upsert: {
            args: Prisma.AccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          aggregate: {
            args: Prisma.AccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccount>
          }
          groupBy: {
            args: Prisma.AccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<AccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.AccountCountArgs<ExtArgs>
            result: $Utils.Optional<AccountCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      VerificationToken: {
        payload: Prisma.$VerificationTokenPayload<ExtArgs>
        fields: Prisma.VerificationTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VerificationTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VerificationTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          findFirst: {
            args: Prisma.VerificationTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VerificationTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          findMany: {
            args: Prisma.VerificationTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          create: {
            args: Prisma.VerificationTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          createMany: {
            args: Prisma.VerificationTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VerificationTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          delete: {
            args: Prisma.VerificationTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          update: {
            args: Prisma.VerificationTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          deleteMany: {
            args: Prisma.VerificationTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VerificationTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VerificationTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          upsert: {
            args: Prisma.VerificationTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          aggregate: {
            args: Prisma.VerificationTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVerificationToken>
          }
          groupBy: {
            args: Prisma.VerificationTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<VerificationTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.VerificationTokenCountArgs<ExtArgs>
            result: $Utils.Optional<VerificationTokenCountAggregateOutputType> | number
          }
        }
      }
      StudentProfile: {
        payload: Prisma.$StudentProfilePayload<ExtArgs>
        fields: Prisma.StudentProfileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentProfileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentProfileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>
          }
          findFirst: {
            args: Prisma.StudentProfileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentProfileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>
          }
          findMany: {
            args: Prisma.StudentProfileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>[]
          }
          create: {
            args: Prisma.StudentProfileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>
          }
          createMany: {
            args: Prisma.StudentProfileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentProfileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>[]
          }
          delete: {
            args: Prisma.StudentProfileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>
          }
          update: {
            args: Prisma.StudentProfileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>
          }
          deleteMany: {
            args: Prisma.StudentProfileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentProfileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StudentProfileUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>[]
          }
          upsert: {
            args: Prisma.StudentProfileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentProfilePayload>
          }
          aggregate: {
            args: Prisma.StudentProfileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudentProfile>
          }
          groupBy: {
            args: Prisma.StudentProfileGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentProfileGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentProfileCountArgs<ExtArgs>
            result: $Utils.Optional<StudentProfileCountAggregateOutputType> | number
          }
        }
      }
      EmployerProfile: {
        payload: Prisma.$EmployerProfilePayload<ExtArgs>
        fields: Prisma.EmployerProfileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmployerProfileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmployerProfileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>
          }
          findFirst: {
            args: Prisma.EmployerProfileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmployerProfileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>
          }
          findMany: {
            args: Prisma.EmployerProfileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>[]
          }
          create: {
            args: Prisma.EmployerProfileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>
          }
          createMany: {
            args: Prisma.EmployerProfileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmployerProfileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>[]
          }
          delete: {
            args: Prisma.EmployerProfileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>
          }
          update: {
            args: Prisma.EmployerProfileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>
          }
          deleteMany: {
            args: Prisma.EmployerProfileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmployerProfileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmployerProfileUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>[]
          }
          upsert: {
            args: Prisma.EmployerProfileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmployerProfilePayload>
          }
          aggregate: {
            args: Prisma.EmployerProfileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmployerProfile>
          }
          groupBy: {
            args: Prisma.EmployerProfileGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmployerProfileGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmployerProfileCountArgs<ExtArgs>
            result: $Utils.Optional<EmployerProfileCountAggregateOutputType> | number
          }
        }
      }
      Company: {
        payload: Prisma.$CompanyPayload<ExtArgs>
        fields: Prisma.CompanyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CompanyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CompanyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          findFirst: {
            args: Prisma.CompanyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CompanyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          findMany: {
            args: Prisma.CompanyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          create: {
            args: Prisma.CompanyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          createMany: {
            args: Prisma.CompanyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CompanyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          delete: {
            args: Prisma.CompanyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          update: {
            args: Prisma.CompanyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          deleteMany: {
            args: Prisma.CompanyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CompanyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CompanyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          upsert: {
            args: Prisma.CompanyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          aggregate: {
            args: Prisma.CompanyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCompany>
          }
          groupBy: {
            args: Prisma.CompanyGroupByArgs<ExtArgs>
            result: $Utils.Optional<CompanyGroupByOutputType>[]
          }
          count: {
            args: Prisma.CompanyCountArgs<ExtArgs>
            result: $Utils.Optional<CompanyCountAggregateOutputType> | number
          }
        }
      }
      Event: {
        payload: Prisma.$EventPayload<ExtArgs>
        fields: Prisma.EventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          findFirst: {
            args: Prisma.EventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          findMany: {
            args: Prisma.EventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          create: {
            args: Prisma.EventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          createMany: {
            args: Prisma.EventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          delete: {
            args: Prisma.EventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          update: {
            args: Prisma.EventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          deleteMany: {
            args: Prisma.EventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          upsert: {
            args: Prisma.EventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          aggregate: {
            args: Prisma.EventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEvent>
          }
          groupBy: {
            args: Prisma.EventGroupByArgs<ExtArgs>
            result: $Utils.Optional<EventGroupByOutputType>[]
          }
          count: {
            args: Prisma.EventCountArgs<ExtArgs>
            result: $Utils.Optional<EventCountAggregateOutputType> | number
          }
        }
      }
      CompanyTimeSlot: {
        payload: Prisma.$CompanyTimeSlotPayload<ExtArgs>
        fields: Prisma.CompanyTimeSlotFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CompanyTimeSlotFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CompanyTimeSlotFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>
          }
          findFirst: {
            args: Prisma.CompanyTimeSlotFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CompanyTimeSlotFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>
          }
          findMany: {
            args: Prisma.CompanyTimeSlotFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>[]
          }
          create: {
            args: Prisma.CompanyTimeSlotCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>
          }
          createMany: {
            args: Prisma.CompanyTimeSlotCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CompanyTimeSlotCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>[]
          }
          delete: {
            args: Prisma.CompanyTimeSlotDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>
          }
          update: {
            args: Prisma.CompanyTimeSlotUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>
          }
          deleteMany: {
            args: Prisma.CompanyTimeSlotDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CompanyTimeSlotUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CompanyTimeSlotUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>[]
          }
          upsert: {
            args: Prisma.CompanyTimeSlotUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyTimeSlotPayload>
          }
          aggregate: {
            args: Prisma.CompanyTimeSlotAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCompanyTimeSlot>
          }
          groupBy: {
            args: Prisma.CompanyTimeSlotGroupByArgs<ExtArgs>
            result: $Utils.Optional<CompanyTimeSlotGroupByOutputType>[]
          }
          count: {
            args: Prisma.CompanyTimeSlotCountArgs<ExtArgs>
            result: $Utils.Optional<CompanyTimeSlotCountAggregateOutputType> | number
          }
        }
      }
      StudentRegistration: {
        payload: Prisma.$StudentRegistrationPayload<ExtArgs>
        fields: Prisma.StudentRegistrationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentRegistrationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentRegistrationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>
          }
          findFirst: {
            args: Prisma.StudentRegistrationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentRegistrationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>
          }
          findMany: {
            args: Prisma.StudentRegistrationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>[]
          }
          create: {
            args: Prisma.StudentRegistrationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>
          }
          createMany: {
            args: Prisma.StudentRegistrationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentRegistrationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>[]
          }
          delete: {
            args: Prisma.StudentRegistrationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>
          }
          update: {
            args: Prisma.StudentRegistrationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>
          }
          deleteMany: {
            args: Prisma.StudentRegistrationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentRegistrationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StudentRegistrationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>[]
          }
          upsert: {
            args: Prisma.StudentRegistrationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentRegistrationPayload>
          }
          aggregate: {
            args: Prisma.StudentRegistrationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudentRegistration>
          }
          groupBy: {
            args: Prisma.StudentRegistrationGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentRegistrationGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentRegistrationCountArgs<ExtArgs>
            result: $Utils.Optional<StudentRegistrationCountAggregateOutputType> | number
          }
        }
      }
      StudentSlotBooking: {
        payload: Prisma.$StudentSlotBookingPayload<ExtArgs>
        fields: Prisma.StudentSlotBookingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentSlotBookingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentSlotBookingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>
          }
          findFirst: {
            args: Prisma.StudentSlotBookingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentSlotBookingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>
          }
          findMany: {
            args: Prisma.StudentSlotBookingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>[]
          }
          create: {
            args: Prisma.StudentSlotBookingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>
          }
          createMany: {
            args: Prisma.StudentSlotBookingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentSlotBookingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>[]
          }
          delete: {
            args: Prisma.StudentSlotBookingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>
          }
          update: {
            args: Prisma.StudentSlotBookingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>
          }
          deleteMany: {
            args: Prisma.StudentSlotBookingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentSlotBookingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StudentSlotBookingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>[]
          }
          upsert: {
            args: Prisma.StudentSlotBookingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentSlotBookingPayload>
          }
          aggregate: {
            args: Prisma.StudentSlotBookingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudentSlotBooking>
          }
          groupBy: {
            args: Prisma.StudentSlotBookingGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentSlotBookingGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentSlotBookingCountArgs<ExtArgs>
            result: $Utils.Optional<StudentSlotBookingCountAggregateOutputType> | number
          }
        }
      }
      SponsorshipHold: {
        payload: Prisma.$SponsorshipHoldPayload<ExtArgs>
        fields: Prisma.SponsorshipHoldFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SponsorshipHoldFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SponsorshipHoldFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>
          }
          findFirst: {
            args: Prisma.SponsorshipHoldFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SponsorshipHoldFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>
          }
          findMany: {
            args: Prisma.SponsorshipHoldFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>[]
          }
          create: {
            args: Prisma.SponsorshipHoldCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>
          }
          createMany: {
            args: Prisma.SponsorshipHoldCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SponsorshipHoldCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>[]
          }
          delete: {
            args: Prisma.SponsorshipHoldDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>
          }
          update: {
            args: Prisma.SponsorshipHoldUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>
          }
          deleteMany: {
            args: Prisma.SponsorshipHoldDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SponsorshipHoldUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SponsorshipHoldUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>[]
          }
          upsert: {
            args: Prisma.SponsorshipHoldUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipHoldPayload>
          }
          aggregate: {
            args: Prisma.SponsorshipHoldAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSponsorshipHold>
          }
          groupBy: {
            args: Prisma.SponsorshipHoldGroupByArgs<ExtArgs>
            result: $Utils.Optional<SponsorshipHoldGroupByOutputType>[]
          }
          count: {
            args: Prisma.SponsorshipHoldCountArgs<ExtArgs>
            result: $Utils.Optional<SponsorshipHoldCountAggregateOutputType> | number
          }
        }
      }
      Sponsorship: {
        payload: Prisma.$SponsorshipPayload<ExtArgs>
        fields: Prisma.SponsorshipFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SponsorshipFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SponsorshipFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>
          }
          findFirst: {
            args: Prisma.SponsorshipFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SponsorshipFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>
          }
          findMany: {
            args: Prisma.SponsorshipFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>[]
          }
          create: {
            args: Prisma.SponsorshipCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>
          }
          createMany: {
            args: Prisma.SponsorshipCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SponsorshipCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>[]
          }
          delete: {
            args: Prisma.SponsorshipDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>
          }
          update: {
            args: Prisma.SponsorshipUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>
          }
          deleteMany: {
            args: Prisma.SponsorshipDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SponsorshipUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SponsorshipUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>[]
          }
          upsert: {
            args: Prisma.SponsorshipUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SponsorshipPayload>
          }
          aggregate: {
            args: Prisma.SponsorshipAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSponsorship>
          }
          groupBy: {
            args: Prisma.SponsorshipGroupByArgs<ExtArgs>
            result: $Utils.Optional<SponsorshipGroupByOutputType>[]
          }
          count: {
            args: Prisma.SponsorshipCountArgs<ExtArgs>
            result: $Utils.Optional<SponsorshipCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    post?: PostOmit
    account?: AccountOmit
    session?: SessionOmit
    user?: UserOmit
    verificationToken?: VerificationTokenOmit
    studentProfile?: StudentProfileOmit
    employerProfile?: EmployerProfileOmit
    company?: CompanyOmit
    event?: EventOmit
    companyTimeSlot?: CompanyTimeSlotOmit
    studentRegistration?: StudentRegistrationOmit
    studentSlotBooking?: StudentSlotBookingOmit
    sponsorshipHold?: SponsorshipHoldOmit
    sponsorship?: SponsorshipOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    accounts: number
    sessions: number
    posts: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    accounts?: boolean | UserCountOutputTypeCountAccountsArgs
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    posts?: boolean | UserCountOutputTypeCountPostsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPostsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
  }


  /**
   * Count Type StudentProfileCountOutputType
   */

  export type StudentProfileCountOutputType = {
    registrations: number
  }

  export type StudentProfileCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrations?: boolean | StudentProfileCountOutputTypeCountRegistrationsArgs
  }

  // Custom InputTypes
  /**
   * StudentProfileCountOutputType without action
   */
  export type StudentProfileCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfileCountOutputType
     */
    select?: StudentProfileCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StudentProfileCountOutputType without action
   */
  export type StudentProfileCountOutputTypeCountRegistrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentRegistrationWhereInput
  }


  /**
   * Count Type CompanyCountOutputType
   */

  export type CompanyCountOutputType = {
    employers: number
    timeSlots: number
    holds: number
    sponsorships: number
  }

  export type CompanyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    employers?: boolean | CompanyCountOutputTypeCountEmployersArgs
    timeSlots?: boolean | CompanyCountOutputTypeCountTimeSlotsArgs
    holds?: boolean | CompanyCountOutputTypeCountHoldsArgs
    sponsorships?: boolean | CompanyCountOutputTypeCountSponsorshipsArgs
  }

  // Custom InputTypes
  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyCountOutputType
     */
    select?: CompanyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountEmployersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmployerProfileWhereInput
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountTimeSlotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyTimeSlotWhereInput
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountHoldsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SponsorshipHoldWhereInput
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountSponsorshipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SponsorshipWhereInput
  }


  /**
   * Count Type EventCountOutputType
   */

  export type EventCountOutputType = {
    timeSlots: number
    registrations: number
    holds: number
    sponsorships: number
  }

  export type EventCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    timeSlots?: boolean | EventCountOutputTypeCountTimeSlotsArgs
    registrations?: boolean | EventCountOutputTypeCountRegistrationsArgs
    holds?: boolean | EventCountOutputTypeCountHoldsArgs
    sponsorships?: boolean | EventCountOutputTypeCountSponsorshipsArgs
  }

  // Custom InputTypes
  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventCountOutputType
     */
    select?: EventCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeCountTimeSlotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyTimeSlotWhereInput
  }

  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeCountRegistrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentRegistrationWhereInput
  }

  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeCountHoldsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SponsorshipHoldWhereInput
  }

  /**
   * EventCountOutputType without action
   */
  export type EventCountOutputTypeCountSponsorshipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SponsorshipWhereInput
  }


  /**
   * Count Type StudentRegistrationCountOutputType
   */

  export type StudentRegistrationCountOutputType = {
    bookings: number
  }

  export type StudentRegistrationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bookings?: boolean | StudentRegistrationCountOutputTypeCountBookingsArgs
  }

  // Custom InputTypes
  /**
   * StudentRegistrationCountOutputType without action
   */
  export type StudentRegistrationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistrationCountOutputType
     */
    select?: StudentRegistrationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StudentRegistrationCountOutputType without action
   */
  export type StudentRegistrationCountOutputTypeCountBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentSlotBookingWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Post
   */

  export type AggregatePost = {
    _count: PostCountAggregateOutputType | null
    _avg: PostAvgAggregateOutputType | null
    _sum: PostSumAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  export type PostAvgAggregateOutputType = {
    id: number | null
  }

  export type PostSumAggregateOutputType = {
    id: number | null
  }

  export type PostMinAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
    createdById: string | null
  }

  export type PostMaxAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
    createdById: string | null
  }

  export type PostCountAggregateOutputType = {
    id: number
    name: number
    createdAt: number
    updatedAt: number
    createdById: number
    _all: number
  }


  export type PostAvgAggregateInputType = {
    id?: true
  }

  export type PostSumAggregateInputType = {
    id?: true
  }

  export type PostMinAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
  }

  export type PostMaxAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
  }

  export type PostCountAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
    _all?: true
  }

  export type PostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Post to aggregate.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Posts
    **/
    _count?: true | PostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PostSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PostMaxAggregateInputType
  }

  export type GetPostAggregateType<T extends PostAggregateArgs> = {
        [P in keyof T & keyof AggregatePost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePost[P]>
      : GetScalarType<T[P], AggregatePost[P]>
  }




  export type PostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
    orderBy?: PostOrderByWithAggregationInput | PostOrderByWithAggregationInput[]
    by: PostScalarFieldEnum[] | PostScalarFieldEnum
    having?: PostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PostCountAggregateInputType | true
    _avg?: PostAvgAggregateInputType
    _sum?: PostSumAggregateInputType
    _min?: PostMinAggregateInputType
    _max?: PostMaxAggregateInputType
  }

  export type PostGroupByOutputType = {
    id: number
    name: string
    createdAt: Date
    updatedAt: Date
    createdById: string
    _count: PostCountAggregateOutputType | null
    _avg: PostAvgAggregateOutputType | null
    _sum: PostSumAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  type GetPostGroupByPayload<T extends PostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PostGroupByOutputType[P]>
            : GetScalarType<T[P], PostGroupByOutputType[P]>
        }
      >
    >


  export type PostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectScalar = {
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
  }

  export type PostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "createdAt" | "updatedAt" | "createdById", ExtArgs["result"]["post"]>
  export type PostInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PostIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PostIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $PostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Post"
    objects: {
      createdBy: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      createdAt: Date
      updatedAt: Date
      createdById: string
    }, ExtArgs["result"]["post"]>
    composites: {}
  }

  type PostGetPayload<S extends boolean | null | undefined | PostDefaultArgs> = $Result.GetResult<Prisma.$PostPayload, S>

  type PostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PostCountAggregateInputType | true
    }

  export interface PostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Post'], meta: { name: 'Post' } }
    /**
     * Find zero or one Post that matches the filter.
     * @param {PostFindUniqueArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PostFindUniqueArgs>(args: SelectSubset<T, PostFindUniqueArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Post that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PostFindUniqueOrThrowArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PostFindUniqueOrThrowArgs>(args: SelectSubset<T, PostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Post that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindFirstArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PostFindFirstArgs>(args?: SelectSubset<T, PostFindFirstArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Post that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindFirstOrThrowArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PostFindFirstOrThrowArgs>(args?: SelectSubset<T, PostFindFirstOrThrowArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Posts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Posts
     * const posts = await prisma.post.findMany()
     * 
     * // Get first 10 Posts
     * const posts = await prisma.post.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const postWithIdOnly = await prisma.post.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PostFindManyArgs>(args?: SelectSubset<T, PostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Post.
     * @param {PostCreateArgs} args - Arguments to create a Post.
     * @example
     * // Create one Post
     * const Post = await prisma.post.create({
     *   data: {
     *     // ... data to create a Post
     *   }
     * })
     * 
     */
    create<T extends PostCreateArgs>(args: SelectSubset<T, PostCreateArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Posts.
     * @param {PostCreateManyArgs} args - Arguments to create many Posts.
     * @example
     * // Create many Posts
     * const post = await prisma.post.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PostCreateManyArgs>(args?: SelectSubset<T, PostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Posts and returns the data saved in the database.
     * @param {PostCreateManyAndReturnArgs} args - Arguments to create many Posts.
     * @example
     * // Create many Posts
     * const post = await prisma.post.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Posts and only return the `id`
     * const postWithIdOnly = await prisma.post.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PostCreateManyAndReturnArgs>(args?: SelectSubset<T, PostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Post.
     * @param {PostDeleteArgs} args - Arguments to delete one Post.
     * @example
     * // Delete one Post
     * const Post = await prisma.post.delete({
     *   where: {
     *     // ... filter to delete one Post
     *   }
     * })
     * 
     */
    delete<T extends PostDeleteArgs>(args: SelectSubset<T, PostDeleteArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Post.
     * @param {PostUpdateArgs} args - Arguments to update one Post.
     * @example
     * // Update one Post
     * const post = await prisma.post.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PostUpdateArgs>(args: SelectSubset<T, PostUpdateArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Posts.
     * @param {PostDeleteManyArgs} args - Arguments to filter Posts to delete.
     * @example
     * // Delete a few Posts
     * const { count } = await prisma.post.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PostDeleteManyArgs>(args?: SelectSubset<T, PostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Posts
     * const post = await prisma.post.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PostUpdateManyArgs>(args: SelectSubset<T, PostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posts and returns the data updated in the database.
     * @param {PostUpdateManyAndReturnArgs} args - Arguments to update many Posts.
     * @example
     * // Update many Posts
     * const post = await prisma.post.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Posts and only return the `id`
     * const postWithIdOnly = await prisma.post.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PostUpdateManyAndReturnArgs>(args: SelectSubset<T, PostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Post.
     * @param {PostUpsertArgs} args - Arguments to update or create a Post.
     * @example
     * // Update or create a Post
     * const post = await prisma.post.upsert({
     *   create: {
     *     // ... data to create a Post
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Post we want to update
     *   }
     * })
     */
    upsert<T extends PostUpsertArgs>(args: SelectSubset<T, PostUpsertArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Posts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostCountArgs} args - Arguments to filter Posts to count.
     * @example
     * // Count the number of Posts
     * const count = await prisma.post.count({
     *   where: {
     *     // ... the filter for the Posts we want to count
     *   }
     * })
    **/
    count<T extends PostCountArgs>(
      args?: Subset<T, PostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Post.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PostAggregateArgs>(args: Subset<T, PostAggregateArgs>): Prisma.PrismaPromise<GetPostAggregateType<T>>

    /**
     * Group by Post.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PostGroupByArgs['orderBy'] }
        : { orderBy?: PostGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Post model
   */
  readonly fields: PostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Post.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdBy<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Post model
   */
  interface PostFieldRefs {
    readonly id: FieldRef<"Post", 'Int'>
    readonly name: FieldRef<"Post", 'String'>
    readonly createdAt: FieldRef<"Post", 'DateTime'>
    readonly updatedAt: FieldRef<"Post", 'DateTime'>
    readonly createdById: FieldRef<"Post", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Post findUnique
   */
  export type PostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post findUniqueOrThrow
   */
  export type PostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post findFirst
   */
  export type PostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post findFirstOrThrow
   */
  export type PostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post findMany
   */
  export type PostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Posts to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post create
   */
  export type PostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The data needed to create a Post.
     */
    data: XOR<PostCreateInput, PostUncheckedCreateInput>
  }

  /**
   * Post createMany
   */
  export type PostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Posts.
     */
    data: PostCreateManyInput | PostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Post createManyAndReturn
   */
  export type PostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * The data used to create many Posts.
     */
    data: PostCreateManyInput | PostCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Post update
   */
  export type PostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The data needed to update a Post.
     */
    data: XOR<PostUpdateInput, PostUncheckedUpdateInput>
    /**
     * Choose, which Post to update.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post updateMany
   */
  export type PostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Posts.
     */
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyInput>
    /**
     * Filter which Posts to update
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to update.
     */
    limit?: number
  }

  /**
   * Post updateManyAndReturn
   */
  export type PostUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * The data used to update Posts.
     */
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyInput>
    /**
     * Filter which Posts to update
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Post upsert
   */
  export type PostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The filter to search for the Post to update in case it exists.
     */
    where: PostWhereUniqueInput
    /**
     * In case the Post found by the `where` argument doesn't exist, create a new Post with this data.
     */
    create: XOR<PostCreateInput, PostUncheckedCreateInput>
    /**
     * In case the Post was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PostUpdateInput, PostUncheckedUpdateInput>
  }

  /**
   * Post delete
   */
  export type PostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter which Post to delete.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post deleteMany
   */
  export type PostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Posts to delete
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to delete.
     */
    limit?: number
  }

  /**
   * Post without action
   */
  export type PostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
  }


  /**
   * Model Account
   */

  export type AggregateAccount = {
    _count: AccountCountAggregateOutputType | null
    _avg: AccountAvgAggregateOutputType | null
    _sum: AccountSumAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  export type AccountAvgAggregateOutputType = {
    expires_at: number | null
    refresh_token_expires_in: number | null
  }

  export type AccountSumAggregateOutputType = {
    expires_at: number | null
    refresh_token_expires_in: number | null
  }

  export type AccountMinAggregateOutputType = {
    id: string | null
    userId: string | null
    type: string | null
    provider: string | null
    providerAccountId: string | null
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
  }

  export type AccountMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    type: string | null
    provider: string | null
    providerAccountId: string | null
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
  }

  export type AccountCountAggregateOutputType = {
    id: number
    userId: number
    type: number
    provider: number
    providerAccountId: number
    refresh_token: number
    access_token: number
    expires_at: number
    token_type: number
    scope: number
    id_token: number
    session_state: number
    refresh_token_expires_in: number
    _all: number
  }


  export type AccountAvgAggregateInputType = {
    expires_at?: true
    refresh_token_expires_in?: true
  }

  export type AccountSumAggregateInputType = {
    expires_at?: true
    refresh_token_expires_in?: true
  }

  export type AccountMinAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
  }

  export type AccountMaxAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
  }

  export type AccountCountAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
    _all?: true
  }

  export type AccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Account to aggregate.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Accounts
    **/
    _count?: true | AccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AccountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AccountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AccountMaxAggregateInputType
  }

  export type GetAccountAggregateType<T extends AccountAggregateArgs> = {
        [P in keyof T & keyof AggregateAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccount[P]>
      : GetScalarType<T[P], AggregateAccount[P]>
  }




  export type AccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithAggregationInput | AccountOrderByWithAggregationInput[]
    by: AccountScalarFieldEnum[] | AccountScalarFieldEnum
    having?: AccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AccountCountAggregateInputType | true
    _avg?: AccountAvgAggregateInputType
    _sum?: AccountSumAggregateInputType
    _min?: AccountMinAggregateInputType
    _max?: AccountMaxAggregateInputType
  }

  export type AccountGroupByOutputType = {
    id: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
    _count: AccountCountAggregateOutputType | null
    _avg: AccountAvgAggregateOutputType | null
    _sum: AccountSumAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  type GetAccountGroupByPayload<T extends AccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AccountGroupByOutputType[P]>
            : GetScalarType<T[P], AccountGroupByOutputType[P]>
        }
      >
    >


  export type AccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectScalar = {
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
  }

  export type AccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "type" | "provider" | "providerAccountId" | "refresh_token" | "access_token" | "expires_at" | "token_type" | "scope" | "id_token" | "session_state" | "refresh_token_expires_in", ExtArgs["result"]["account"]>
  export type AccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Account"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      type: string
      provider: string
      providerAccountId: string
      refresh_token: string | null
      access_token: string | null
      expires_at: number | null
      token_type: string | null
      scope: string | null
      id_token: string | null
      session_state: string | null
      refresh_token_expires_in: number | null
    }, ExtArgs["result"]["account"]>
    composites: {}
  }

  type AccountGetPayload<S extends boolean | null | undefined | AccountDefaultArgs> = $Result.GetResult<Prisma.$AccountPayload, S>

  type AccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AccountCountAggregateInputType | true
    }

  export interface AccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Account'], meta: { name: 'Account' } }
    /**
     * Find zero or one Account that matches the filter.
     * @param {AccountFindUniqueArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AccountFindUniqueArgs>(args: SelectSubset<T, AccountFindUniqueArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Account that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AccountFindUniqueOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AccountFindUniqueOrThrowArgs>(args: SelectSubset<T, AccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AccountFindFirstArgs>(args?: SelectSubset<T, AccountFindFirstArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AccountFindFirstOrThrowArgs>(args?: SelectSubset<T, AccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Accounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Accounts
     * const accounts = await prisma.account.findMany()
     * 
     * // Get first 10 Accounts
     * const accounts = await prisma.account.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const accountWithIdOnly = await prisma.account.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AccountFindManyArgs>(args?: SelectSubset<T, AccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Account.
     * @param {AccountCreateArgs} args - Arguments to create a Account.
     * @example
     * // Create one Account
     * const Account = await prisma.account.create({
     *   data: {
     *     // ... data to create a Account
     *   }
     * })
     * 
     */
    create<T extends AccountCreateArgs>(args: SelectSubset<T, AccountCreateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Accounts.
     * @param {AccountCreateManyArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AccountCreateManyArgs>(args?: SelectSubset<T, AccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Accounts and returns the data saved in the database.
     * @param {AccountCreateManyAndReturnArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AccountCreateManyAndReturnArgs>(args?: SelectSubset<T, AccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Account.
     * @param {AccountDeleteArgs} args - Arguments to delete one Account.
     * @example
     * // Delete one Account
     * const Account = await prisma.account.delete({
     *   where: {
     *     // ... filter to delete one Account
     *   }
     * })
     * 
     */
    delete<T extends AccountDeleteArgs>(args: SelectSubset<T, AccountDeleteArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Account.
     * @param {AccountUpdateArgs} args - Arguments to update one Account.
     * @example
     * // Update one Account
     * const account = await prisma.account.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AccountUpdateArgs>(args: SelectSubset<T, AccountUpdateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Accounts.
     * @param {AccountDeleteManyArgs} args - Arguments to filter Accounts to delete.
     * @example
     * // Delete a few Accounts
     * const { count } = await prisma.account.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AccountDeleteManyArgs>(args?: SelectSubset<T, AccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AccountUpdateManyArgs>(args: SelectSubset<T, AccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts and returns the data updated in the database.
     * @param {AccountUpdateManyAndReturnArgs} args - Arguments to update many Accounts.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AccountUpdateManyAndReturnArgs>(args: SelectSubset<T, AccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Account.
     * @param {AccountUpsertArgs} args - Arguments to update or create a Account.
     * @example
     * // Update or create a Account
     * const account = await prisma.account.upsert({
     *   create: {
     *     // ... data to create a Account
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Account we want to update
     *   }
     * })
     */
    upsert<T extends AccountUpsertArgs>(args: SelectSubset<T, AccountUpsertArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountCountArgs} args - Arguments to filter Accounts to count.
     * @example
     * // Count the number of Accounts
     * const count = await prisma.account.count({
     *   where: {
     *     // ... the filter for the Accounts we want to count
     *   }
     * })
    **/
    count<T extends AccountCountArgs>(
      args?: Subset<T, AccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AccountAggregateArgs>(args: Subset<T, AccountAggregateArgs>): Prisma.PrismaPromise<GetAccountAggregateType<T>>

    /**
     * Group by Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AccountGroupByArgs['orderBy'] }
        : { orderBy?: AccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Account model
   */
  readonly fields: AccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Account.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Account model
   */
  interface AccountFieldRefs {
    readonly id: FieldRef<"Account", 'String'>
    readonly userId: FieldRef<"Account", 'String'>
    readonly type: FieldRef<"Account", 'String'>
    readonly provider: FieldRef<"Account", 'String'>
    readonly providerAccountId: FieldRef<"Account", 'String'>
    readonly refresh_token: FieldRef<"Account", 'String'>
    readonly access_token: FieldRef<"Account", 'String'>
    readonly expires_at: FieldRef<"Account", 'Int'>
    readonly token_type: FieldRef<"Account", 'String'>
    readonly scope: FieldRef<"Account", 'String'>
    readonly id_token: FieldRef<"Account", 'String'>
    readonly session_state: FieldRef<"Account", 'String'>
    readonly refresh_token_expires_in: FieldRef<"Account", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Account findUnique
   */
  export type AccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findUniqueOrThrow
   */
  export type AccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findFirst
   */
  export type AccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findFirstOrThrow
   */
  export type AccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findMany
   */
  export type AccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Accounts to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account create
   */
  export type AccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to create a Account.
     */
    data: XOR<AccountCreateInput, AccountUncheckedCreateInput>
  }

  /**
   * Account createMany
   */
  export type AccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Account createManyAndReturn
   */
  export type AccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account update
   */
  export type AccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to update a Account.
     */
    data: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
    /**
     * Choose, which Account to update.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account updateMany
   */
  export type AccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
  }

  /**
   * Account updateManyAndReturn
   */
  export type AccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account upsert
   */
  export type AccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The filter to search for the Account to update in case it exists.
     */
    where: AccountWhereUniqueInput
    /**
     * In case the Account found by the `where` argument doesn't exist, create a new Account with this data.
     */
    create: XOR<AccountCreateInput, AccountUncheckedCreateInput>
    /**
     * In case the Account was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
  }

  /**
   * Account delete
   */
  export type AccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter which Account to delete.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account deleteMany
   */
  export type AccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Accounts to delete
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to delete.
     */
    limit?: number
  }

  /**
   * Account without action
   */
  export type AccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    sessionToken: string | null
    userId: string | null
    expires: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    sessionToken: string | null
    userId: string | null
    expires: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    sessionToken: number
    userId: number
    expires: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    sessionToken: string
    userId: string
    expires: Date
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sessionToken" | "userId" | "expires", ExtArgs["result"]["session"]>
  export type SessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sessionToken: string
      userId: string
      expires: Date
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly sessionToken: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'String'>
    readonly expires: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    passwordHash: string | null
    role: $Enums.Role | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    passwordHash: string | null
    role: $Enums.Role | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    emailVerified: number
    image: number
    passwordHash: number
    role: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    passwordHash?: true
    role?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    passwordHash?: true
    role?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    passwordHash?: true
    role?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    passwordHash: string | null
    role: $Enums.Role
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    passwordHash?: boolean
    role?: boolean
    accounts?: boolean | User$accountsArgs<ExtArgs>
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    student?: boolean | User$studentArgs<ExtArgs>
    employer?: boolean | User$employerArgs<ExtArgs>
    posts?: boolean | User$postsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    passwordHash?: boolean
    role?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    passwordHash?: boolean
    role?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    passwordHash?: boolean
    role?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "emailVerified" | "image" | "passwordHash" | "role", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    accounts?: boolean | User$accountsArgs<ExtArgs>
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    student?: boolean | User$studentArgs<ExtArgs>
    employer?: boolean | User$employerArgs<ExtArgs>
    posts?: boolean | User$postsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      accounts: Prisma.$AccountPayload<ExtArgs>[]
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      student: Prisma.$StudentProfilePayload<ExtArgs> | null
      employer: Prisma.$EmployerProfilePayload<ExtArgs> | null
      posts: Prisma.$PostPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string | null
      email: string | null
      emailVerified: Date | null
      image: string | null
      passwordHash: string | null
      role: $Enums.Role
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    accounts<T extends User$accountsArgs<ExtArgs> = {}>(args?: Subset<T, User$accountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    sessions<T extends User$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    student<T extends User$studentArgs<ExtArgs> = {}>(args?: Subset<T, User$studentArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    employer<T extends User$employerArgs<ExtArgs> = {}>(args?: Subset<T, User$employerArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    posts<T extends User$postsArgs<ExtArgs> = {}>(args?: Subset<T, User$postsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly emailVerified: FieldRef<"User", 'DateTime'>
    readonly image: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data?: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.accounts
   */
  export type User$accountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    cursor?: AccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * User.sessions
   */
  export type User$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * User.student
   */
  export type User$studentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    where?: StudentProfileWhereInput
  }

  /**
   * User.employer
   */
  export type User$employerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    where?: EmployerProfileWhereInput
  }

  /**
   * User.posts
   */
  export type User$postsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    where?: PostWhereInput
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    cursor?: PostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model VerificationToken
   */

  export type AggregateVerificationToken = {
    _count: VerificationTokenCountAggregateOutputType | null
    _min: VerificationTokenMinAggregateOutputType | null
    _max: VerificationTokenMaxAggregateOutputType | null
  }

  export type VerificationTokenMinAggregateOutputType = {
    identifier: string | null
    token: string | null
    expires: Date | null
  }

  export type VerificationTokenMaxAggregateOutputType = {
    identifier: string | null
    token: string | null
    expires: Date | null
  }

  export type VerificationTokenCountAggregateOutputType = {
    identifier: number
    token: number
    expires: number
    _all: number
  }


  export type VerificationTokenMinAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
  }

  export type VerificationTokenMaxAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
  }

  export type VerificationTokenCountAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
    _all?: true
  }

  export type VerificationTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationToken to aggregate.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VerificationTokens
    **/
    _count?: true | VerificationTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VerificationTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VerificationTokenMaxAggregateInputType
  }

  export type GetVerificationTokenAggregateType<T extends VerificationTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateVerificationToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVerificationToken[P]>
      : GetScalarType<T[P], AggregateVerificationToken[P]>
  }




  export type VerificationTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VerificationTokenWhereInput
    orderBy?: VerificationTokenOrderByWithAggregationInput | VerificationTokenOrderByWithAggregationInput[]
    by: VerificationTokenScalarFieldEnum[] | VerificationTokenScalarFieldEnum
    having?: VerificationTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VerificationTokenCountAggregateInputType | true
    _min?: VerificationTokenMinAggregateInputType
    _max?: VerificationTokenMaxAggregateInputType
  }

  export type VerificationTokenGroupByOutputType = {
    identifier: string
    token: string
    expires: Date
    _count: VerificationTokenCountAggregateOutputType | null
    _min: VerificationTokenMinAggregateOutputType | null
    _max: VerificationTokenMaxAggregateOutputType | null
  }

  type GetVerificationTokenGroupByPayload<T extends VerificationTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VerificationTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VerificationTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VerificationTokenGroupByOutputType[P]>
            : GetScalarType<T[P], VerificationTokenGroupByOutputType[P]>
        }
      >
    >


  export type VerificationTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectScalar = {
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }

  export type VerificationTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"identifier" | "token" | "expires", ExtArgs["result"]["verificationToken"]>

  export type $VerificationTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VerificationToken"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      identifier: string
      token: string
      expires: Date
    }, ExtArgs["result"]["verificationToken"]>
    composites: {}
  }

  type VerificationTokenGetPayload<S extends boolean | null | undefined | VerificationTokenDefaultArgs> = $Result.GetResult<Prisma.$VerificationTokenPayload, S>

  type VerificationTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VerificationTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VerificationTokenCountAggregateInputType | true
    }

  export interface VerificationTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VerificationToken'], meta: { name: 'VerificationToken' } }
    /**
     * Find zero or one VerificationToken that matches the filter.
     * @param {VerificationTokenFindUniqueArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VerificationTokenFindUniqueArgs>(args: SelectSubset<T, VerificationTokenFindUniqueArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VerificationToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VerificationTokenFindUniqueOrThrowArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VerificationTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, VerificationTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindFirstArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VerificationTokenFindFirstArgs>(args?: SelectSubset<T, VerificationTokenFindFirstArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindFirstOrThrowArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VerificationTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, VerificationTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VerificationTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VerificationTokens
     * const verificationTokens = await prisma.verificationToken.findMany()
     * 
     * // Get first 10 VerificationTokens
     * const verificationTokens = await prisma.verificationToken.findMany({ take: 10 })
     * 
     * // Only select the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.findMany({ select: { identifier: true } })
     * 
     */
    findMany<T extends VerificationTokenFindManyArgs>(args?: SelectSubset<T, VerificationTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VerificationToken.
     * @param {VerificationTokenCreateArgs} args - Arguments to create a VerificationToken.
     * @example
     * // Create one VerificationToken
     * const VerificationToken = await prisma.verificationToken.create({
     *   data: {
     *     // ... data to create a VerificationToken
     *   }
     * })
     * 
     */
    create<T extends VerificationTokenCreateArgs>(args: SelectSubset<T, VerificationTokenCreateArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VerificationTokens.
     * @param {VerificationTokenCreateManyArgs} args - Arguments to create many VerificationTokens.
     * @example
     * // Create many VerificationTokens
     * const verificationToken = await prisma.verificationToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VerificationTokenCreateManyArgs>(args?: SelectSubset<T, VerificationTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VerificationTokens and returns the data saved in the database.
     * @param {VerificationTokenCreateManyAndReturnArgs} args - Arguments to create many VerificationTokens.
     * @example
     * // Create many VerificationTokens
     * const verificationToken = await prisma.verificationToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VerificationTokens and only return the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.createManyAndReturn({
     *   select: { identifier: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VerificationTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, VerificationTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VerificationToken.
     * @param {VerificationTokenDeleteArgs} args - Arguments to delete one VerificationToken.
     * @example
     * // Delete one VerificationToken
     * const VerificationToken = await prisma.verificationToken.delete({
     *   where: {
     *     // ... filter to delete one VerificationToken
     *   }
     * })
     * 
     */
    delete<T extends VerificationTokenDeleteArgs>(args: SelectSubset<T, VerificationTokenDeleteArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VerificationToken.
     * @param {VerificationTokenUpdateArgs} args - Arguments to update one VerificationToken.
     * @example
     * // Update one VerificationToken
     * const verificationToken = await prisma.verificationToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VerificationTokenUpdateArgs>(args: SelectSubset<T, VerificationTokenUpdateArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VerificationTokens.
     * @param {VerificationTokenDeleteManyArgs} args - Arguments to filter VerificationTokens to delete.
     * @example
     * // Delete a few VerificationTokens
     * const { count } = await prisma.verificationToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VerificationTokenDeleteManyArgs>(args?: SelectSubset<T, VerificationTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VerificationTokens
     * const verificationToken = await prisma.verificationToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VerificationTokenUpdateManyArgs>(args: SelectSubset<T, VerificationTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationTokens and returns the data updated in the database.
     * @param {VerificationTokenUpdateManyAndReturnArgs} args - Arguments to update many VerificationTokens.
     * @example
     * // Update many VerificationTokens
     * const verificationToken = await prisma.verificationToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VerificationTokens and only return the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.updateManyAndReturn({
     *   select: { identifier: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VerificationTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, VerificationTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VerificationToken.
     * @param {VerificationTokenUpsertArgs} args - Arguments to update or create a VerificationToken.
     * @example
     * // Update or create a VerificationToken
     * const verificationToken = await prisma.verificationToken.upsert({
     *   create: {
     *     // ... data to create a VerificationToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VerificationToken we want to update
     *   }
     * })
     */
    upsert<T extends VerificationTokenUpsertArgs>(args: SelectSubset<T, VerificationTokenUpsertArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VerificationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenCountArgs} args - Arguments to filter VerificationTokens to count.
     * @example
     * // Count the number of VerificationTokens
     * const count = await prisma.verificationToken.count({
     *   where: {
     *     // ... the filter for the VerificationTokens we want to count
     *   }
     * })
    **/
    count<T extends VerificationTokenCountArgs>(
      args?: Subset<T, VerificationTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VerificationTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VerificationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VerificationTokenAggregateArgs>(args: Subset<T, VerificationTokenAggregateArgs>): Prisma.PrismaPromise<GetVerificationTokenAggregateType<T>>

    /**
     * Group by VerificationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VerificationTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VerificationTokenGroupByArgs['orderBy'] }
        : { orderBy?: VerificationTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VerificationTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVerificationTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VerificationToken model
   */
  readonly fields: VerificationTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VerificationToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VerificationTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VerificationToken model
   */
  interface VerificationTokenFieldRefs {
    readonly identifier: FieldRef<"VerificationToken", 'String'>
    readonly token: FieldRef<"VerificationToken", 'String'>
    readonly expires: FieldRef<"VerificationToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VerificationToken findUnique
   */
  export type VerificationTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken findUniqueOrThrow
   */
  export type VerificationTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken findFirst
   */
  export type VerificationTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationTokens.
     */
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken findFirstOrThrow
   */
  export type VerificationTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationTokens.
     */
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken findMany
   */
  export type VerificationTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationTokens to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken create
   */
  export type VerificationTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data needed to create a VerificationToken.
     */
    data: XOR<VerificationTokenCreateInput, VerificationTokenUncheckedCreateInput>
  }

  /**
   * VerificationToken createMany
   */
  export type VerificationTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VerificationTokens.
     */
    data: VerificationTokenCreateManyInput | VerificationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationToken createManyAndReturn
   */
  export type VerificationTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data used to create many VerificationTokens.
     */
    data: VerificationTokenCreateManyInput | VerificationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationToken update
   */
  export type VerificationTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data needed to update a VerificationToken.
     */
    data: XOR<VerificationTokenUpdateInput, VerificationTokenUncheckedUpdateInput>
    /**
     * Choose, which VerificationToken to update.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken updateMany
   */
  export type VerificationTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VerificationTokens.
     */
    data: XOR<VerificationTokenUpdateManyMutationInput, VerificationTokenUncheckedUpdateManyInput>
    /**
     * Filter which VerificationTokens to update
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to update.
     */
    limit?: number
  }

  /**
   * VerificationToken updateManyAndReturn
   */
  export type VerificationTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data used to update VerificationTokens.
     */
    data: XOR<VerificationTokenUpdateManyMutationInput, VerificationTokenUncheckedUpdateManyInput>
    /**
     * Filter which VerificationTokens to update
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to update.
     */
    limit?: number
  }

  /**
   * VerificationToken upsert
   */
  export type VerificationTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The filter to search for the VerificationToken to update in case it exists.
     */
    where: VerificationTokenWhereUniqueInput
    /**
     * In case the VerificationToken found by the `where` argument doesn't exist, create a new VerificationToken with this data.
     */
    create: XOR<VerificationTokenCreateInput, VerificationTokenUncheckedCreateInput>
    /**
     * In case the VerificationToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VerificationTokenUpdateInput, VerificationTokenUncheckedUpdateInput>
  }

  /**
   * VerificationToken delete
   */
  export type VerificationTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter which VerificationToken to delete.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken deleteMany
   */
  export type VerificationTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationTokens to delete
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to delete.
     */
    limit?: number
  }

  /**
   * VerificationToken without action
   */
  export type VerificationTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
  }


  /**
   * Model StudentProfile
   */

  export type AggregateStudentProfile = {
    _count: StudentProfileCountAggregateOutputType | null
    _avg: StudentProfileAvgAggregateOutputType | null
    _sum: StudentProfileSumAggregateOutputType | null
    _min: StudentProfileMinAggregateOutputType | null
    _max: StudentProfileMaxAggregateOutputType | null
  }

  export type StudentProfileAvgAggregateOutputType = {
    gradYear: number | null
  }

  export type StudentProfileSumAggregateOutputType = {
    gradYear: number | null
  }

  export type StudentProfileMinAggregateOutputType = {
    id: string | null
    userId: string | null
    fullName: string | null
    gradYear: number | null
    major: string | null
  }

  export type StudentProfileMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    fullName: string | null
    gradYear: number | null
    major: string | null
  }

  export type StudentProfileCountAggregateOutputType = {
    id: number
    userId: number
    fullName: number
    gradYear: number
    major: number
    _all: number
  }


  export type StudentProfileAvgAggregateInputType = {
    gradYear?: true
  }

  export type StudentProfileSumAggregateInputType = {
    gradYear?: true
  }

  export type StudentProfileMinAggregateInputType = {
    id?: true
    userId?: true
    fullName?: true
    gradYear?: true
    major?: true
  }

  export type StudentProfileMaxAggregateInputType = {
    id?: true
    userId?: true
    fullName?: true
    gradYear?: true
    major?: true
  }

  export type StudentProfileCountAggregateInputType = {
    id?: true
    userId?: true
    fullName?: true
    gradYear?: true
    major?: true
    _all?: true
  }

  export type StudentProfileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentProfile to aggregate.
     */
    where?: StudentProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentProfiles to fetch.
     */
    orderBy?: StudentProfileOrderByWithRelationInput | StudentProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StudentProfiles
    **/
    _count?: true | StudentProfileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentProfileAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentProfileSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentProfileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentProfileMaxAggregateInputType
  }

  export type GetStudentProfileAggregateType<T extends StudentProfileAggregateArgs> = {
        [P in keyof T & keyof AggregateStudentProfile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudentProfile[P]>
      : GetScalarType<T[P], AggregateStudentProfile[P]>
  }




  export type StudentProfileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentProfileWhereInput
    orderBy?: StudentProfileOrderByWithAggregationInput | StudentProfileOrderByWithAggregationInput[]
    by: StudentProfileScalarFieldEnum[] | StudentProfileScalarFieldEnum
    having?: StudentProfileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentProfileCountAggregateInputType | true
    _avg?: StudentProfileAvgAggregateInputType
    _sum?: StudentProfileSumAggregateInputType
    _min?: StudentProfileMinAggregateInputType
    _max?: StudentProfileMaxAggregateInputType
  }

  export type StudentProfileGroupByOutputType = {
    id: string
    userId: string
    fullName: string
    gradYear: number | null
    major: string | null
    _count: StudentProfileCountAggregateOutputType | null
    _avg: StudentProfileAvgAggregateOutputType | null
    _sum: StudentProfileSumAggregateOutputType | null
    _min: StudentProfileMinAggregateOutputType | null
    _max: StudentProfileMaxAggregateOutputType | null
  }

  type GetStudentProfileGroupByPayload<T extends StudentProfileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentProfileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentProfileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentProfileGroupByOutputType[P]>
            : GetScalarType<T[P], StudentProfileGroupByOutputType[P]>
        }
      >
    >


  export type StudentProfileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    fullName?: boolean
    gradYear?: boolean
    major?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    registrations?: boolean | StudentProfile$registrationsArgs<ExtArgs>
    _count?: boolean | StudentProfileCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentProfile"]>

  export type StudentProfileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    fullName?: boolean
    gradYear?: boolean
    major?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentProfile"]>

  export type StudentProfileSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    fullName?: boolean
    gradYear?: boolean
    major?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentProfile"]>

  export type StudentProfileSelectScalar = {
    id?: boolean
    userId?: boolean
    fullName?: boolean
    gradYear?: boolean
    major?: boolean
  }

  export type StudentProfileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "fullName" | "gradYear" | "major", ExtArgs["result"]["studentProfile"]>
  export type StudentProfileInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    registrations?: boolean | StudentProfile$registrationsArgs<ExtArgs>
    _count?: boolean | StudentProfileCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StudentProfileIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type StudentProfileIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $StudentProfilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StudentProfile"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      registrations: Prisma.$StudentRegistrationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      fullName: string
      gradYear: number | null
      major: string | null
    }, ExtArgs["result"]["studentProfile"]>
    composites: {}
  }

  type StudentProfileGetPayload<S extends boolean | null | undefined | StudentProfileDefaultArgs> = $Result.GetResult<Prisma.$StudentProfilePayload, S>

  type StudentProfileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StudentProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentProfileCountAggregateInputType | true
    }

  export interface StudentProfileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StudentProfile'], meta: { name: 'StudentProfile' } }
    /**
     * Find zero or one StudentProfile that matches the filter.
     * @param {StudentProfileFindUniqueArgs} args - Arguments to find a StudentProfile
     * @example
     * // Get one StudentProfile
     * const studentProfile = await prisma.studentProfile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentProfileFindUniqueArgs>(args: SelectSubset<T, StudentProfileFindUniqueArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one StudentProfile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudentProfileFindUniqueOrThrowArgs} args - Arguments to find a StudentProfile
     * @example
     * // Get one StudentProfile
     * const studentProfile = await prisma.studentProfile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentProfileFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StudentProfile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentProfileFindFirstArgs} args - Arguments to find a StudentProfile
     * @example
     * // Get one StudentProfile
     * const studentProfile = await prisma.studentProfile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentProfileFindFirstArgs>(args?: SelectSubset<T, StudentProfileFindFirstArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StudentProfile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentProfileFindFirstOrThrowArgs} args - Arguments to find a StudentProfile
     * @example
     * // Get one StudentProfile
     * const studentProfile = await prisma.studentProfile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentProfileFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more StudentProfiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StudentProfiles
     * const studentProfiles = await prisma.studentProfile.findMany()
     * 
     * // Get first 10 StudentProfiles
     * const studentProfiles = await prisma.studentProfile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentProfileWithIdOnly = await prisma.studentProfile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudentProfileFindManyArgs>(args?: SelectSubset<T, StudentProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a StudentProfile.
     * @param {StudentProfileCreateArgs} args - Arguments to create a StudentProfile.
     * @example
     * // Create one StudentProfile
     * const StudentProfile = await prisma.studentProfile.create({
     *   data: {
     *     // ... data to create a StudentProfile
     *   }
     * })
     * 
     */
    create<T extends StudentProfileCreateArgs>(args: SelectSubset<T, StudentProfileCreateArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many StudentProfiles.
     * @param {StudentProfileCreateManyArgs} args - Arguments to create many StudentProfiles.
     * @example
     * // Create many StudentProfiles
     * const studentProfile = await prisma.studentProfile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentProfileCreateManyArgs>(args?: SelectSubset<T, StudentProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StudentProfiles and returns the data saved in the database.
     * @param {StudentProfileCreateManyAndReturnArgs} args - Arguments to create many StudentProfiles.
     * @example
     * // Create many StudentProfiles
     * const studentProfile = await prisma.studentProfile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StudentProfiles and only return the `id`
     * const studentProfileWithIdOnly = await prisma.studentProfile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentProfileCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a StudentProfile.
     * @param {StudentProfileDeleteArgs} args - Arguments to delete one StudentProfile.
     * @example
     * // Delete one StudentProfile
     * const StudentProfile = await prisma.studentProfile.delete({
     *   where: {
     *     // ... filter to delete one StudentProfile
     *   }
     * })
     * 
     */
    delete<T extends StudentProfileDeleteArgs>(args: SelectSubset<T, StudentProfileDeleteArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one StudentProfile.
     * @param {StudentProfileUpdateArgs} args - Arguments to update one StudentProfile.
     * @example
     * // Update one StudentProfile
     * const studentProfile = await prisma.studentProfile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentProfileUpdateArgs>(args: SelectSubset<T, StudentProfileUpdateArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more StudentProfiles.
     * @param {StudentProfileDeleteManyArgs} args - Arguments to filter StudentProfiles to delete.
     * @example
     * // Delete a few StudentProfiles
     * const { count } = await prisma.studentProfile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentProfileDeleteManyArgs>(args?: SelectSubset<T, StudentProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudentProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StudentProfiles
     * const studentProfile = await prisma.studentProfile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentProfileUpdateManyArgs>(args: SelectSubset<T, StudentProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudentProfiles and returns the data updated in the database.
     * @param {StudentProfileUpdateManyAndReturnArgs} args - Arguments to update many StudentProfiles.
     * @example
     * // Update many StudentProfiles
     * const studentProfile = await prisma.studentProfile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more StudentProfiles and only return the `id`
     * const studentProfileWithIdOnly = await prisma.studentProfile.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StudentProfileUpdateManyAndReturnArgs>(args: SelectSubset<T, StudentProfileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one StudentProfile.
     * @param {StudentProfileUpsertArgs} args - Arguments to update or create a StudentProfile.
     * @example
     * // Update or create a StudentProfile
     * const studentProfile = await prisma.studentProfile.upsert({
     *   create: {
     *     // ... data to create a StudentProfile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StudentProfile we want to update
     *   }
     * })
     */
    upsert<T extends StudentProfileUpsertArgs>(args: SelectSubset<T, StudentProfileUpsertArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of StudentProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentProfileCountArgs} args - Arguments to filter StudentProfiles to count.
     * @example
     * // Count the number of StudentProfiles
     * const count = await prisma.studentProfile.count({
     *   where: {
     *     // ... the filter for the StudentProfiles we want to count
     *   }
     * })
    **/
    count<T extends StudentProfileCountArgs>(
      args?: Subset<T, StudentProfileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentProfileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StudentProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentProfileAggregateArgs>(args: Subset<T, StudentProfileAggregateArgs>): Prisma.PrismaPromise<GetStudentProfileAggregateType<T>>

    /**
     * Group by StudentProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentProfileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentProfileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentProfileGroupByArgs['orderBy'] }
        : { orderBy?: StudentProfileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StudentProfile model
   */
  readonly fields: StudentProfileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StudentProfile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentProfileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    registrations<T extends StudentProfile$registrationsArgs<ExtArgs> = {}>(args?: Subset<T, StudentProfile$registrationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StudentProfile model
   */
  interface StudentProfileFieldRefs {
    readonly id: FieldRef<"StudentProfile", 'String'>
    readonly userId: FieldRef<"StudentProfile", 'String'>
    readonly fullName: FieldRef<"StudentProfile", 'String'>
    readonly gradYear: FieldRef<"StudentProfile", 'Int'>
    readonly major: FieldRef<"StudentProfile", 'String'>
  }
    

  // Custom InputTypes
  /**
   * StudentProfile findUnique
   */
  export type StudentProfileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * Filter, which StudentProfile to fetch.
     */
    where: StudentProfileWhereUniqueInput
  }

  /**
   * StudentProfile findUniqueOrThrow
   */
  export type StudentProfileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * Filter, which StudentProfile to fetch.
     */
    where: StudentProfileWhereUniqueInput
  }

  /**
   * StudentProfile findFirst
   */
  export type StudentProfileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * Filter, which StudentProfile to fetch.
     */
    where?: StudentProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentProfiles to fetch.
     */
    orderBy?: StudentProfileOrderByWithRelationInput | StudentProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentProfiles.
     */
    cursor?: StudentProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentProfiles.
     */
    distinct?: StudentProfileScalarFieldEnum | StudentProfileScalarFieldEnum[]
  }

  /**
   * StudentProfile findFirstOrThrow
   */
  export type StudentProfileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * Filter, which StudentProfile to fetch.
     */
    where?: StudentProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentProfiles to fetch.
     */
    orderBy?: StudentProfileOrderByWithRelationInput | StudentProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentProfiles.
     */
    cursor?: StudentProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentProfiles.
     */
    distinct?: StudentProfileScalarFieldEnum | StudentProfileScalarFieldEnum[]
  }

  /**
   * StudentProfile findMany
   */
  export type StudentProfileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * Filter, which StudentProfiles to fetch.
     */
    where?: StudentProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentProfiles to fetch.
     */
    orderBy?: StudentProfileOrderByWithRelationInput | StudentProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StudentProfiles.
     */
    cursor?: StudentProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentProfiles.
     */
    skip?: number
    distinct?: StudentProfileScalarFieldEnum | StudentProfileScalarFieldEnum[]
  }

  /**
   * StudentProfile create
   */
  export type StudentProfileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * The data needed to create a StudentProfile.
     */
    data: XOR<StudentProfileCreateInput, StudentProfileUncheckedCreateInput>
  }

  /**
   * StudentProfile createMany
   */
  export type StudentProfileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StudentProfiles.
     */
    data: StudentProfileCreateManyInput | StudentProfileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * StudentProfile createManyAndReturn
   */
  export type StudentProfileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * The data used to create many StudentProfiles.
     */
    data: StudentProfileCreateManyInput | StudentProfileCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudentProfile update
   */
  export type StudentProfileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * The data needed to update a StudentProfile.
     */
    data: XOR<StudentProfileUpdateInput, StudentProfileUncheckedUpdateInput>
    /**
     * Choose, which StudentProfile to update.
     */
    where: StudentProfileWhereUniqueInput
  }

  /**
   * StudentProfile updateMany
   */
  export type StudentProfileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StudentProfiles.
     */
    data: XOR<StudentProfileUpdateManyMutationInput, StudentProfileUncheckedUpdateManyInput>
    /**
     * Filter which StudentProfiles to update
     */
    where?: StudentProfileWhereInput
    /**
     * Limit how many StudentProfiles to update.
     */
    limit?: number
  }

  /**
   * StudentProfile updateManyAndReturn
   */
  export type StudentProfileUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * The data used to update StudentProfiles.
     */
    data: XOR<StudentProfileUpdateManyMutationInput, StudentProfileUncheckedUpdateManyInput>
    /**
     * Filter which StudentProfiles to update
     */
    where?: StudentProfileWhereInput
    /**
     * Limit how many StudentProfiles to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudentProfile upsert
   */
  export type StudentProfileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * The filter to search for the StudentProfile to update in case it exists.
     */
    where: StudentProfileWhereUniqueInput
    /**
     * In case the StudentProfile found by the `where` argument doesn't exist, create a new StudentProfile with this data.
     */
    create: XOR<StudentProfileCreateInput, StudentProfileUncheckedCreateInput>
    /**
     * In case the StudentProfile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentProfileUpdateInput, StudentProfileUncheckedUpdateInput>
  }

  /**
   * StudentProfile delete
   */
  export type StudentProfileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
    /**
     * Filter which StudentProfile to delete.
     */
    where: StudentProfileWhereUniqueInput
  }

  /**
   * StudentProfile deleteMany
   */
  export type StudentProfileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentProfiles to delete
     */
    where?: StudentProfileWhereInput
    /**
     * Limit how many StudentProfiles to delete.
     */
    limit?: number
  }

  /**
   * StudentProfile.registrations
   */
  export type StudentProfile$registrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    where?: StudentRegistrationWhereInput
    orderBy?: StudentRegistrationOrderByWithRelationInput | StudentRegistrationOrderByWithRelationInput[]
    cursor?: StudentRegistrationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentRegistrationScalarFieldEnum | StudentRegistrationScalarFieldEnum[]
  }

  /**
   * StudentProfile without action
   */
  export type StudentProfileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentProfile
     */
    select?: StudentProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentProfile
     */
    omit?: StudentProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentProfileInclude<ExtArgs> | null
  }


  /**
   * Model EmployerProfile
   */

  export type AggregateEmployerProfile = {
    _count: EmployerProfileCountAggregateOutputType | null
    _min: EmployerProfileMinAggregateOutputType | null
    _max: EmployerProfileMaxAggregateOutputType | null
  }

  export type EmployerProfileMinAggregateOutputType = {
    id: string | null
    userId: string | null
    companyId: string | null
    phone: string | null
    contactEmail: string | null
    representative1: string | null
    representative2: string | null
    representative3: string | null
    representative4: string | null
  }

  export type EmployerProfileMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    companyId: string | null
    phone: string | null
    contactEmail: string | null
    representative1: string | null
    representative2: string | null
    representative3: string | null
    representative4: string | null
  }

  export type EmployerProfileCountAggregateOutputType = {
    id: number
    userId: number
    companyId: number
    phone: number
    contactEmail: number
    representative1: number
    representative2: number
    representative3: number
    representative4: number
    seekingMajors: number
    seekingFor: number
    _all: number
  }


  export type EmployerProfileMinAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    phone?: true
    contactEmail?: true
    representative1?: true
    representative2?: true
    representative3?: true
    representative4?: true
  }

  export type EmployerProfileMaxAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    phone?: true
    contactEmail?: true
    representative1?: true
    representative2?: true
    representative3?: true
    representative4?: true
  }

  export type EmployerProfileCountAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    phone?: true
    contactEmail?: true
    representative1?: true
    representative2?: true
    representative3?: true
    representative4?: true
    seekingMajors?: true
    seekingFor?: true
    _all?: true
  }

  export type EmployerProfileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmployerProfile to aggregate.
     */
    where?: EmployerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmployerProfiles to fetch.
     */
    orderBy?: EmployerProfileOrderByWithRelationInput | EmployerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EmployerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmployerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmployerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EmployerProfiles
    **/
    _count?: true | EmployerProfileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EmployerProfileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EmployerProfileMaxAggregateInputType
  }

  export type GetEmployerProfileAggregateType<T extends EmployerProfileAggregateArgs> = {
        [P in keyof T & keyof AggregateEmployerProfile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmployerProfile[P]>
      : GetScalarType<T[P], AggregateEmployerProfile[P]>
  }




  export type EmployerProfileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmployerProfileWhereInput
    orderBy?: EmployerProfileOrderByWithAggregationInput | EmployerProfileOrderByWithAggregationInput[]
    by: EmployerProfileScalarFieldEnum[] | EmployerProfileScalarFieldEnum
    having?: EmployerProfileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmployerProfileCountAggregateInputType | true
    _min?: EmployerProfileMinAggregateInputType
    _max?: EmployerProfileMaxAggregateInputType
  }

  export type EmployerProfileGroupByOutputType = {
    id: string
    userId: string
    companyId: string
    phone: string | null
    contactEmail: string | null
    representative1: string
    representative2: string | null
    representative3: string | null
    representative4: string | null
    seekingMajors: string[]
    seekingFor: string[]
    _count: EmployerProfileCountAggregateOutputType | null
    _min: EmployerProfileMinAggregateOutputType | null
    _max: EmployerProfileMaxAggregateOutputType | null
  }

  type GetEmployerProfileGroupByPayload<T extends EmployerProfileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmployerProfileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmployerProfileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmployerProfileGroupByOutputType[P]>
            : GetScalarType<T[P], EmployerProfileGroupByOutputType[P]>
        }
      >
    >


  export type EmployerProfileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    phone?: boolean
    contactEmail?: boolean
    representative1?: boolean
    representative2?: boolean
    representative3?: boolean
    representative4?: boolean
    seekingMajors?: boolean
    seekingFor?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["employerProfile"]>

  export type EmployerProfileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    phone?: boolean
    contactEmail?: boolean
    representative1?: boolean
    representative2?: boolean
    representative3?: boolean
    representative4?: boolean
    seekingMajors?: boolean
    seekingFor?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["employerProfile"]>

  export type EmployerProfileSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    phone?: boolean
    contactEmail?: boolean
    representative1?: boolean
    representative2?: boolean
    representative3?: boolean
    representative4?: boolean
    seekingMajors?: boolean
    seekingFor?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["employerProfile"]>

  export type EmployerProfileSelectScalar = {
    id?: boolean
    userId?: boolean
    companyId?: boolean
    phone?: boolean
    contactEmail?: boolean
    representative1?: boolean
    representative2?: boolean
    representative3?: boolean
    representative4?: boolean
    seekingMajors?: boolean
    seekingFor?: boolean
  }

  export type EmployerProfileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "companyId" | "phone" | "contactEmail" | "representative1" | "representative2" | "representative3" | "representative4" | "seekingMajors" | "seekingFor", ExtArgs["result"]["employerProfile"]>
  export type EmployerProfileInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type EmployerProfileIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type EmployerProfileIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }

  export type $EmployerProfilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EmployerProfile"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      company: Prisma.$CompanyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      companyId: string
      phone: string | null
      contactEmail: string | null
      representative1: string
      representative2: string | null
      representative3: string | null
      representative4: string | null
      seekingMajors: string[]
      seekingFor: string[]
    }, ExtArgs["result"]["employerProfile"]>
    composites: {}
  }

  type EmployerProfileGetPayload<S extends boolean | null | undefined | EmployerProfileDefaultArgs> = $Result.GetResult<Prisma.$EmployerProfilePayload, S>

  type EmployerProfileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmployerProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmployerProfileCountAggregateInputType | true
    }

  export interface EmployerProfileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EmployerProfile'], meta: { name: 'EmployerProfile' } }
    /**
     * Find zero or one EmployerProfile that matches the filter.
     * @param {EmployerProfileFindUniqueArgs} args - Arguments to find a EmployerProfile
     * @example
     * // Get one EmployerProfile
     * const employerProfile = await prisma.employerProfile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmployerProfileFindUniqueArgs>(args: SelectSubset<T, EmployerProfileFindUniqueArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EmployerProfile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmployerProfileFindUniqueOrThrowArgs} args - Arguments to find a EmployerProfile
     * @example
     * // Get one EmployerProfile
     * const employerProfile = await prisma.employerProfile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmployerProfileFindUniqueOrThrowArgs>(args: SelectSubset<T, EmployerProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmployerProfile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployerProfileFindFirstArgs} args - Arguments to find a EmployerProfile
     * @example
     * // Get one EmployerProfile
     * const employerProfile = await prisma.employerProfile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmployerProfileFindFirstArgs>(args?: SelectSubset<T, EmployerProfileFindFirstArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmployerProfile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployerProfileFindFirstOrThrowArgs} args - Arguments to find a EmployerProfile
     * @example
     * // Get one EmployerProfile
     * const employerProfile = await prisma.employerProfile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmployerProfileFindFirstOrThrowArgs>(args?: SelectSubset<T, EmployerProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EmployerProfiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployerProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EmployerProfiles
     * const employerProfiles = await prisma.employerProfile.findMany()
     * 
     * // Get first 10 EmployerProfiles
     * const employerProfiles = await prisma.employerProfile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const employerProfileWithIdOnly = await prisma.employerProfile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EmployerProfileFindManyArgs>(args?: SelectSubset<T, EmployerProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EmployerProfile.
     * @param {EmployerProfileCreateArgs} args - Arguments to create a EmployerProfile.
     * @example
     * // Create one EmployerProfile
     * const EmployerProfile = await prisma.employerProfile.create({
     *   data: {
     *     // ... data to create a EmployerProfile
     *   }
     * })
     * 
     */
    create<T extends EmployerProfileCreateArgs>(args: SelectSubset<T, EmployerProfileCreateArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EmployerProfiles.
     * @param {EmployerProfileCreateManyArgs} args - Arguments to create many EmployerProfiles.
     * @example
     * // Create many EmployerProfiles
     * const employerProfile = await prisma.employerProfile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EmployerProfileCreateManyArgs>(args?: SelectSubset<T, EmployerProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EmployerProfiles and returns the data saved in the database.
     * @param {EmployerProfileCreateManyAndReturnArgs} args - Arguments to create many EmployerProfiles.
     * @example
     * // Create many EmployerProfiles
     * const employerProfile = await prisma.employerProfile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EmployerProfiles and only return the `id`
     * const employerProfileWithIdOnly = await prisma.employerProfile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EmployerProfileCreateManyAndReturnArgs>(args?: SelectSubset<T, EmployerProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EmployerProfile.
     * @param {EmployerProfileDeleteArgs} args - Arguments to delete one EmployerProfile.
     * @example
     * // Delete one EmployerProfile
     * const EmployerProfile = await prisma.employerProfile.delete({
     *   where: {
     *     // ... filter to delete one EmployerProfile
     *   }
     * })
     * 
     */
    delete<T extends EmployerProfileDeleteArgs>(args: SelectSubset<T, EmployerProfileDeleteArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EmployerProfile.
     * @param {EmployerProfileUpdateArgs} args - Arguments to update one EmployerProfile.
     * @example
     * // Update one EmployerProfile
     * const employerProfile = await prisma.employerProfile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EmployerProfileUpdateArgs>(args: SelectSubset<T, EmployerProfileUpdateArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EmployerProfiles.
     * @param {EmployerProfileDeleteManyArgs} args - Arguments to filter EmployerProfiles to delete.
     * @example
     * // Delete a few EmployerProfiles
     * const { count } = await prisma.employerProfile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EmployerProfileDeleteManyArgs>(args?: SelectSubset<T, EmployerProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmployerProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployerProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EmployerProfiles
     * const employerProfile = await prisma.employerProfile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EmployerProfileUpdateManyArgs>(args: SelectSubset<T, EmployerProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmployerProfiles and returns the data updated in the database.
     * @param {EmployerProfileUpdateManyAndReturnArgs} args - Arguments to update many EmployerProfiles.
     * @example
     * // Update many EmployerProfiles
     * const employerProfile = await prisma.employerProfile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more EmployerProfiles and only return the `id`
     * const employerProfileWithIdOnly = await prisma.employerProfile.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EmployerProfileUpdateManyAndReturnArgs>(args: SelectSubset<T, EmployerProfileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EmployerProfile.
     * @param {EmployerProfileUpsertArgs} args - Arguments to update or create a EmployerProfile.
     * @example
     * // Update or create a EmployerProfile
     * const employerProfile = await prisma.employerProfile.upsert({
     *   create: {
     *     // ... data to create a EmployerProfile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EmployerProfile we want to update
     *   }
     * })
     */
    upsert<T extends EmployerProfileUpsertArgs>(args: SelectSubset<T, EmployerProfileUpsertArgs<ExtArgs>>): Prisma__EmployerProfileClient<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EmployerProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployerProfileCountArgs} args - Arguments to filter EmployerProfiles to count.
     * @example
     * // Count the number of EmployerProfiles
     * const count = await prisma.employerProfile.count({
     *   where: {
     *     // ... the filter for the EmployerProfiles we want to count
     *   }
     * })
    **/
    count<T extends EmployerProfileCountArgs>(
      args?: Subset<T, EmployerProfileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmployerProfileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EmployerProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployerProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmployerProfileAggregateArgs>(args: Subset<T, EmployerProfileAggregateArgs>): Prisma.PrismaPromise<GetEmployerProfileAggregateType<T>>

    /**
     * Group by EmployerProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmployerProfileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EmployerProfileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmployerProfileGroupByArgs['orderBy'] }
        : { orderBy?: EmployerProfileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmployerProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmployerProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EmployerProfile model
   */
  readonly fields: EmployerProfileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EmployerProfile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmployerProfileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    company<T extends CompanyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyDefaultArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EmployerProfile model
   */
  interface EmployerProfileFieldRefs {
    readonly id: FieldRef<"EmployerProfile", 'String'>
    readonly userId: FieldRef<"EmployerProfile", 'String'>
    readonly companyId: FieldRef<"EmployerProfile", 'String'>
    readonly phone: FieldRef<"EmployerProfile", 'String'>
    readonly contactEmail: FieldRef<"EmployerProfile", 'String'>
    readonly representative1: FieldRef<"EmployerProfile", 'String'>
    readonly representative2: FieldRef<"EmployerProfile", 'String'>
    readonly representative3: FieldRef<"EmployerProfile", 'String'>
    readonly representative4: FieldRef<"EmployerProfile", 'String'>
    readonly seekingMajors: FieldRef<"EmployerProfile", 'String[]'>
    readonly seekingFor: FieldRef<"EmployerProfile", 'String[]'>
  }
    

  // Custom InputTypes
  /**
   * EmployerProfile findUnique
   */
  export type EmployerProfileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * Filter, which EmployerProfile to fetch.
     */
    where: EmployerProfileWhereUniqueInput
  }

  /**
   * EmployerProfile findUniqueOrThrow
   */
  export type EmployerProfileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * Filter, which EmployerProfile to fetch.
     */
    where: EmployerProfileWhereUniqueInput
  }

  /**
   * EmployerProfile findFirst
   */
  export type EmployerProfileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * Filter, which EmployerProfile to fetch.
     */
    where?: EmployerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmployerProfiles to fetch.
     */
    orderBy?: EmployerProfileOrderByWithRelationInput | EmployerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EmployerProfiles.
     */
    cursor?: EmployerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmployerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmployerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmployerProfiles.
     */
    distinct?: EmployerProfileScalarFieldEnum | EmployerProfileScalarFieldEnum[]
  }

  /**
   * EmployerProfile findFirstOrThrow
   */
  export type EmployerProfileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * Filter, which EmployerProfile to fetch.
     */
    where?: EmployerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmployerProfiles to fetch.
     */
    orderBy?: EmployerProfileOrderByWithRelationInput | EmployerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EmployerProfiles.
     */
    cursor?: EmployerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmployerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmployerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmployerProfiles.
     */
    distinct?: EmployerProfileScalarFieldEnum | EmployerProfileScalarFieldEnum[]
  }

  /**
   * EmployerProfile findMany
   */
  export type EmployerProfileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * Filter, which EmployerProfiles to fetch.
     */
    where?: EmployerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmployerProfiles to fetch.
     */
    orderBy?: EmployerProfileOrderByWithRelationInput | EmployerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EmployerProfiles.
     */
    cursor?: EmployerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmployerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmployerProfiles.
     */
    skip?: number
    distinct?: EmployerProfileScalarFieldEnum | EmployerProfileScalarFieldEnum[]
  }

  /**
   * EmployerProfile create
   */
  export type EmployerProfileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * The data needed to create a EmployerProfile.
     */
    data: XOR<EmployerProfileCreateInput, EmployerProfileUncheckedCreateInput>
  }

  /**
   * EmployerProfile createMany
   */
  export type EmployerProfileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EmployerProfiles.
     */
    data: EmployerProfileCreateManyInput | EmployerProfileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmployerProfile createManyAndReturn
   */
  export type EmployerProfileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * The data used to create many EmployerProfiles.
     */
    data: EmployerProfileCreateManyInput | EmployerProfileCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmployerProfile update
   */
  export type EmployerProfileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * The data needed to update a EmployerProfile.
     */
    data: XOR<EmployerProfileUpdateInput, EmployerProfileUncheckedUpdateInput>
    /**
     * Choose, which EmployerProfile to update.
     */
    where: EmployerProfileWhereUniqueInput
  }

  /**
   * EmployerProfile updateMany
   */
  export type EmployerProfileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EmployerProfiles.
     */
    data: XOR<EmployerProfileUpdateManyMutationInput, EmployerProfileUncheckedUpdateManyInput>
    /**
     * Filter which EmployerProfiles to update
     */
    where?: EmployerProfileWhereInput
    /**
     * Limit how many EmployerProfiles to update.
     */
    limit?: number
  }

  /**
   * EmployerProfile updateManyAndReturn
   */
  export type EmployerProfileUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * The data used to update EmployerProfiles.
     */
    data: XOR<EmployerProfileUpdateManyMutationInput, EmployerProfileUncheckedUpdateManyInput>
    /**
     * Filter which EmployerProfiles to update
     */
    where?: EmployerProfileWhereInput
    /**
     * Limit how many EmployerProfiles to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmployerProfile upsert
   */
  export type EmployerProfileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * The filter to search for the EmployerProfile to update in case it exists.
     */
    where: EmployerProfileWhereUniqueInput
    /**
     * In case the EmployerProfile found by the `where` argument doesn't exist, create a new EmployerProfile with this data.
     */
    create: XOR<EmployerProfileCreateInput, EmployerProfileUncheckedCreateInput>
    /**
     * In case the EmployerProfile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmployerProfileUpdateInput, EmployerProfileUncheckedUpdateInput>
  }

  /**
   * EmployerProfile delete
   */
  export type EmployerProfileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    /**
     * Filter which EmployerProfile to delete.
     */
    where: EmployerProfileWhereUniqueInput
  }

  /**
   * EmployerProfile deleteMany
   */
  export type EmployerProfileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmployerProfiles to delete
     */
    where?: EmployerProfileWhereInput
    /**
     * Limit how many EmployerProfiles to delete.
     */
    limit?: number
  }

  /**
   * EmployerProfile without action
   */
  export type EmployerProfileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
  }


  /**
   * Model Company
   */

  export type AggregateCompany = {
    _count: CompanyCountAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  export type CompanyMinAggregateOutputType = {
    id: string | null
    name: string | null
    website: string | null
    description: string | null
    logoObjectKey: string | null
    emailDomain: string | null
    approvalStatus: $Enums.EmployerApprovalStatus | null
  }

  export type CompanyMaxAggregateOutputType = {
    id: string | null
    name: string | null
    website: string | null
    description: string | null
    logoObjectKey: string | null
    emailDomain: string | null
    approvalStatus: $Enums.EmployerApprovalStatus | null
  }

  export type CompanyCountAggregateOutputType = {
    id: number
    name: number
    website: number
    description: number
    logoObjectKey: number
    emailDomain: number
    approvalStatus: number
    _all: number
  }


  export type CompanyMinAggregateInputType = {
    id?: true
    name?: true
    website?: true
    description?: true
    logoObjectKey?: true
    emailDomain?: true
    approvalStatus?: true
  }

  export type CompanyMaxAggregateInputType = {
    id?: true
    name?: true
    website?: true
    description?: true
    logoObjectKey?: true
    emailDomain?: true
    approvalStatus?: true
  }

  export type CompanyCountAggregateInputType = {
    id?: true
    name?: true
    website?: true
    description?: true
    logoObjectKey?: true
    emailDomain?: true
    approvalStatus?: true
    _all?: true
  }

  export type CompanyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Company to aggregate.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Companies
    **/
    _count?: true | CompanyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CompanyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CompanyMaxAggregateInputType
  }

  export type GetCompanyAggregateType<T extends CompanyAggregateArgs> = {
        [P in keyof T & keyof AggregateCompany]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCompany[P]>
      : GetScalarType<T[P], AggregateCompany[P]>
  }




  export type CompanyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyWhereInput
    orderBy?: CompanyOrderByWithAggregationInput | CompanyOrderByWithAggregationInput[]
    by: CompanyScalarFieldEnum[] | CompanyScalarFieldEnum
    having?: CompanyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CompanyCountAggregateInputType | true
    _min?: CompanyMinAggregateInputType
    _max?: CompanyMaxAggregateInputType
  }

  export type CompanyGroupByOutputType = {
    id: string
    name: string
    website: string | null
    description: string | null
    logoObjectKey: string | null
    emailDomain: string | null
    approvalStatus: $Enums.EmployerApprovalStatus
    _count: CompanyCountAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  type GetCompanyGroupByPayload<T extends CompanyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CompanyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CompanyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CompanyGroupByOutputType[P]>
            : GetScalarType<T[P], CompanyGroupByOutputType[P]>
        }
      >
    >


  export type CompanySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    website?: boolean
    description?: boolean
    logoObjectKey?: boolean
    emailDomain?: boolean
    approvalStatus?: boolean
    employers?: boolean | Company$employersArgs<ExtArgs>
    timeSlots?: boolean | Company$timeSlotsArgs<ExtArgs>
    holds?: boolean | Company$holdsArgs<ExtArgs>
    sponsorships?: boolean | Company$sponsorshipsArgs<ExtArgs>
    _count?: boolean | CompanyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["company"]>

  export type CompanySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    website?: boolean
    description?: boolean
    logoObjectKey?: boolean
    emailDomain?: boolean
    approvalStatus?: boolean
  }, ExtArgs["result"]["company"]>

  export type CompanySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    website?: boolean
    description?: boolean
    logoObjectKey?: boolean
    emailDomain?: boolean
    approvalStatus?: boolean
  }, ExtArgs["result"]["company"]>

  export type CompanySelectScalar = {
    id?: boolean
    name?: boolean
    website?: boolean
    description?: boolean
    logoObjectKey?: boolean
    emailDomain?: boolean
    approvalStatus?: boolean
  }

  export type CompanyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "website" | "description" | "logoObjectKey" | "emailDomain" | "approvalStatus", ExtArgs["result"]["company"]>
  export type CompanyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    employers?: boolean | Company$employersArgs<ExtArgs>
    timeSlots?: boolean | Company$timeSlotsArgs<ExtArgs>
    holds?: boolean | Company$holdsArgs<ExtArgs>
    sponsorships?: boolean | Company$sponsorshipsArgs<ExtArgs>
    _count?: boolean | CompanyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CompanyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CompanyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CompanyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Company"
    objects: {
      employers: Prisma.$EmployerProfilePayload<ExtArgs>[]
      timeSlots: Prisma.$CompanyTimeSlotPayload<ExtArgs>[]
      holds: Prisma.$SponsorshipHoldPayload<ExtArgs>[]
      sponsorships: Prisma.$SponsorshipPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      website: string | null
      description: string | null
      logoObjectKey: string | null
      emailDomain: string | null
      approvalStatus: $Enums.EmployerApprovalStatus
    }, ExtArgs["result"]["company"]>
    composites: {}
  }

  type CompanyGetPayload<S extends boolean | null | undefined | CompanyDefaultArgs> = $Result.GetResult<Prisma.$CompanyPayload, S>

  type CompanyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CompanyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CompanyCountAggregateInputType | true
    }

  export interface CompanyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Company'], meta: { name: 'Company' } }
    /**
     * Find zero or one Company that matches the filter.
     * @param {CompanyFindUniqueArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CompanyFindUniqueArgs>(args: SelectSubset<T, CompanyFindUniqueArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Company that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CompanyFindUniqueOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CompanyFindUniqueOrThrowArgs>(args: SelectSubset<T, CompanyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindFirstArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CompanyFindFirstArgs>(args?: SelectSubset<T, CompanyFindFirstArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindFirstOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CompanyFindFirstOrThrowArgs>(args?: SelectSubset<T, CompanyFindFirstOrThrowArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Companies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Companies
     * const companies = await prisma.company.findMany()
     * 
     * // Get first 10 Companies
     * const companies = await prisma.company.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const companyWithIdOnly = await prisma.company.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CompanyFindManyArgs>(args?: SelectSubset<T, CompanyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Company.
     * @param {CompanyCreateArgs} args - Arguments to create a Company.
     * @example
     * // Create one Company
     * const Company = await prisma.company.create({
     *   data: {
     *     // ... data to create a Company
     *   }
     * })
     * 
     */
    create<T extends CompanyCreateArgs>(args: SelectSubset<T, CompanyCreateArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Companies.
     * @param {CompanyCreateManyArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CompanyCreateManyArgs>(args?: SelectSubset<T, CompanyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Companies and returns the data saved in the database.
     * @param {CompanyCreateManyAndReturnArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Companies and only return the `id`
     * const companyWithIdOnly = await prisma.company.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CompanyCreateManyAndReturnArgs>(args?: SelectSubset<T, CompanyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Company.
     * @param {CompanyDeleteArgs} args - Arguments to delete one Company.
     * @example
     * // Delete one Company
     * const Company = await prisma.company.delete({
     *   where: {
     *     // ... filter to delete one Company
     *   }
     * })
     * 
     */
    delete<T extends CompanyDeleteArgs>(args: SelectSubset<T, CompanyDeleteArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Company.
     * @param {CompanyUpdateArgs} args - Arguments to update one Company.
     * @example
     * // Update one Company
     * const company = await prisma.company.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CompanyUpdateArgs>(args: SelectSubset<T, CompanyUpdateArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Companies.
     * @param {CompanyDeleteManyArgs} args - Arguments to filter Companies to delete.
     * @example
     * // Delete a few Companies
     * const { count } = await prisma.company.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CompanyDeleteManyArgs>(args?: SelectSubset<T, CompanyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CompanyUpdateManyArgs>(args: SelectSubset<T, CompanyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies and returns the data updated in the database.
     * @param {CompanyUpdateManyAndReturnArgs} args - Arguments to update many Companies.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Companies and only return the `id`
     * const companyWithIdOnly = await prisma.company.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CompanyUpdateManyAndReturnArgs>(args: SelectSubset<T, CompanyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Company.
     * @param {CompanyUpsertArgs} args - Arguments to update or create a Company.
     * @example
     * // Update or create a Company
     * const company = await prisma.company.upsert({
     *   create: {
     *     // ... data to create a Company
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Company we want to update
     *   }
     * })
     */
    upsert<T extends CompanyUpsertArgs>(args: SelectSubset<T, CompanyUpsertArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyCountArgs} args - Arguments to filter Companies to count.
     * @example
     * // Count the number of Companies
     * const count = await prisma.company.count({
     *   where: {
     *     // ... the filter for the Companies we want to count
     *   }
     * })
    **/
    count<T extends CompanyCountArgs>(
      args?: Subset<T, CompanyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CompanyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CompanyAggregateArgs>(args: Subset<T, CompanyAggregateArgs>): Prisma.PrismaPromise<GetCompanyAggregateType<T>>

    /**
     * Group by Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CompanyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CompanyGroupByArgs['orderBy'] }
        : { orderBy?: CompanyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CompanyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompanyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Company model
   */
  readonly fields: CompanyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Company.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CompanyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    employers<T extends Company$employersArgs<ExtArgs> = {}>(args?: Subset<T, Company$employersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmployerProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    timeSlots<T extends Company$timeSlotsArgs<ExtArgs> = {}>(args?: Subset<T, Company$timeSlotsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    holds<T extends Company$holdsArgs<ExtArgs> = {}>(args?: Subset<T, Company$holdsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    sponsorships<T extends Company$sponsorshipsArgs<ExtArgs> = {}>(args?: Subset<T, Company$sponsorshipsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Company model
   */
  interface CompanyFieldRefs {
    readonly id: FieldRef<"Company", 'String'>
    readonly name: FieldRef<"Company", 'String'>
    readonly website: FieldRef<"Company", 'String'>
    readonly description: FieldRef<"Company", 'String'>
    readonly logoObjectKey: FieldRef<"Company", 'String'>
    readonly emailDomain: FieldRef<"Company", 'String'>
    readonly approvalStatus: FieldRef<"Company", 'EmployerApprovalStatus'>
  }
    

  // Custom InputTypes
  /**
   * Company findUnique
   */
  export type CompanyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company findUniqueOrThrow
   */
  export type CompanyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company findFirst
   */
  export type CompanyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company findFirstOrThrow
   */
  export type CompanyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company findMany
   */
  export type CompanyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Companies to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company create
   */
  export type CompanyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The data needed to create a Company.
     */
    data: XOR<CompanyCreateInput, CompanyUncheckedCreateInput>
  }

  /**
   * Company createMany
   */
  export type CompanyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Companies.
     */
    data: CompanyCreateManyInput | CompanyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Company createManyAndReturn
   */
  export type CompanyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data used to create many Companies.
     */
    data: CompanyCreateManyInput | CompanyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Company update
   */
  export type CompanyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The data needed to update a Company.
     */
    data: XOR<CompanyUpdateInput, CompanyUncheckedUpdateInput>
    /**
     * Choose, which Company to update.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company updateMany
   */
  export type CompanyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Companies.
     */
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyInput>
    /**
     * Filter which Companies to update
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to update.
     */
    limit?: number
  }

  /**
   * Company updateManyAndReturn
   */
  export type CompanyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data used to update Companies.
     */
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyInput>
    /**
     * Filter which Companies to update
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to update.
     */
    limit?: number
  }

  /**
   * Company upsert
   */
  export type CompanyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The filter to search for the Company to update in case it exists.
     */
    where: CompanyWhereUniqueInput
    /**
     * In case the Company found by the `where` argument doesn't exist, create a new Company with this data.
     */
    create: XOR<CompanyCreateInput, CompanyUncheckedCreateInput>
    /**
     * In case the Company was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CompanyUpdateInput, CompanyUncheckedUpdateInput>
  }

  /**
   * Company delete
   */
  export type CompanyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter which Company to delete.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company deleteMany
   */
  export type CompanyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Companies to delete
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to delete.
     */
    limit?: number
  }

  /**
   * Company.employers
   */
  export type Company$employersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmployerProfile
     */
    select?: EmployerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmployerProfile
     */
    omit?: EmployerProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmployerProfileInclude<ExtArgs> | null
    where?: EmployerProfileWhereInput
    orderBy?: EmployerProfileOrderByWithRelationInput | EmployerProfileOrderByWithRelationInput[]
    cursor?: EmployerProfileWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EmployerProfileScalarFieldEnum | EmployerProfileScalarFieldEnum[]
  }

  /**
   * Company.timeSlots
   */
  export type Company$timeSlotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    where?: CompanyTimeSlotWhereInput
    orderBy?: CompanyTimeSlotOrderByWithRelationInput | CompanyTimeSlotOrderByWithRelationInput[]
    cursor?: CompanyTimeSlotWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CompanyTimeSlotScalarFieldEnum | CompanyTimeSlotScalarFieldEnum[]
  }

  /**
   * Company.holds
   */
  export type Company$holdsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    where?: SponsorshipHoldWhereInput
    orderBy?: SponsorshipHoldOrderByWithRelationInput | SponsorshipHoldOrderByWithRelationInput[]
    cursor?: SponsorshipHoldWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SponsorshipHoldScalarFieldEnum | SponsorshipHoldScalarFieldEnum[]
  }

  /**
   * Company.sponsorships
   */
  export type Company$sponsorshipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    where?: SponsorshipWhereInput
    orderBy?: SponsorshipOrderByWithRelationInput | SponsorshipOrderByWithRelationInput[]
    cursor?: SponsorshipWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SponsorshipScalarFieldEnum | SponsorshipScalarFieldEnum[]
  }

  /**
   * Company without action
   */
  export type CompanyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
  }


  /**
   * Model Event
   */

  export type AggregateEvent = {
    _count: EventCountAggregateOutputType | null
    _avg: EventAvgAggregateOutputType | null
    _sum: EventSumAggregateOutputType | null
    _min: EventMinAggregateOutputType | null
    _max: EventMaxAggregateOutputType | null
  }

  export type EventAvgAggregateOutputType = {
    totalTables: number | null
    slotWindowStartMinutes: number | null
    slotWindowEndMinutes: number | null
    slotIntervalMinutes: number | null
    silverPriceCents: number | null
    goldPriceCents: number | null
    platinumPriceCents: number | null
    silverTables: number | null
    goldTables: number | null
    platinumTables: number | null
  }

  export type EventSumAggregateOutputType = {
    totalTables: number | null
    slotWindowStartMinutes: number | null
    slotWindowEndMinutes: number | null
    slotIntervalMinutes: number | null
    silverPriceCents: number | null
    goldPriceCents: number | null
    platinumPriceCents: number | null
    silverTables: number | null
    goldTables: number | null
    platinumTables: number | null
  }

  export type EventMinAggregateOutputType = {
    id: string | null
    name: string | null
    startsAt: Date | null
    endsAt: Date | null
    totalTables: number | null
    studentRegistrationOpensAt: Date | null
    studentRegistrationClosesAt: Date | null
    studentRegistrationMode: $Enums.StudentRegistrationMode | null
    employerRegistrationOpensAt: Date | null
    employerRegistrationClosesAt: Date | null
    employerRegistrationMode: $Enums.StudentRegistrationMode | null
    slotWindowStartMinutes: number | null
    slotWindowEndMinutes: number | null
    slotIntervalMinutes: number | null
    silverPriceCents: number | null
    goldPriceCents: number | null
    platinumPriceCents: number | null
    silverTables: number | null
    goldTables: number | null
    platinumTables: number | null
  }

  export type EventMaxAggregateOutputType = {
    id: string | null
    name: string | null
    startsAt: Date | null
    endsAt: Date | null
    totalTables: number | null
    studentRegistrationOpensAt: Date | null
    studentRegistrationClosesAt: Date | null
    studentRegistrationMode: $Enums.StudentRegistrationMode | null
    employerRegistrationOpensAt: Date | null
    employerRegistrationClosesAt: Date | null
    employerRegistrationMode: $Enums.StudentRegistrationMode | null
    slotWindowStartMinutes: number | null
    slotWindowEndMinutes: number | null
    slotIntervalMinutes: number | null
    silverPriceCents: number | null
    goldPriceCents: number | null
    platinumPriceCents: number | null
    silverTables: number | null
    goldTables: number | null
    platinumTables: number | null
  }

  export type EventCountAggregateOutputType = {
    id: number
    name: number
    startsAt: number
    endsAt: number
    totalTables: number
    studentRegistrationOpensAt: number
    studentRegistrationClosesAt: number
    studentRegistrationMode: number
    employerRegistrationOpensAt: number
    employerRegistrationClosesAt: number
    employerRegistrationMode: number
    slotWindowStartMinutes: number
    slotWindowEndMinutes: number
    slotIntervalMinutes: number
    silverPriceCents: number
    goldPriceCents: number
    platinumPriceCents: number
    silverTables: number
    goldTables: number
    platinumTables: number
    _all: number
  }


  export type EventAvgAggregateInputType = {
    totalTables?: true
    slotWindowStartMinutes?: true
    slotWindowEndMinutes?: true
    slotIntervalMinutes?: true
    silverPriceCents?: true
    goldPriceCents?: true
    platinumPriceCents?: true
    silverTables?: true
    goldTables?: true
    platinumTables?: true
  }

  export type EventSumAggregateInputType = {
    totalTables?: true
    slotWindowStartMinutes?: true
    slotWindowEndMinutes?: true
    slotIntervalMinutes?: true
    silverPriceCents?: true
    goldPriceCents?: true
    platinumPriceCents?: true
    silverTables?: true
    goldTables?: true
    platinumTables?: true
  }

  export type EventMinAggregateInputType = {
    id?: true
    name?: true
    startsAt?: true
    endsAt?: true
    totalTables?: true
    studentRegistrationOpensAt?: true
    studentRegistrationClosesAt?: true
    studentRegistrationMode?: true
    employerRegistrationOpensAt?: true
    employerRegistrationClosesAt?: true
    employerRegistrationMode?: true
    slotWindowStartMinutes?: true
    slotWindowEndMinutes?: true
    slotIntervalMinutes?: true
    silverPriceCents?: true
    goldPriceCents?: true
    platinumPriceCents?: true
    silverTables?: true
    goldTables?: true
    platinumTables?: true
  }

  export type EventMaxAggregateInputType = {
    id?: true
    name?: true
    startsAt?: true
    endsAt?: true
    totalTables?: true
    studentRegistrationOpensAt?: true
    studentRegistrationClosesAt?: true
    studentRegistrationMode?: true
    employerRegistrationOpensAt?: true
    employerRegistrationClosesAt?: true
    employerRegistrationMode?: true
    slotWindowStartMinutes?: true
    slotWindowEndMinutes?: true
    slotIntervalMinutes?: true
    silverPriceCents?: true
    goldPriceCents?: true
    platinumPriceCents?: true
    silverTables?: true
    goldTables?: true
    platinumTables?: true
  }

  export type EventCountAggregateInputType = {
    id?: true
    name?: true
    startsAt?: true
    endsAt?: true
    totalTables?: true
    studentRegistrationOpensAt?: true
    studentRegistrationClosesAt?: true
    studentRegistrationMode?: true
    employerRegistrationOpensAt?: true
    employerRegistrationClosesAt?: true
    employerRegistrationMode?: true
    slotWindowStartMinutes?: true
    slotWindowEndMinutes?: true
    slotIntervalMinutes?: true
    silverPriceCents?: true
    goldPriceCents?: true
    platinumPriceCents?: true
    silverTables?: true
    goldTables?: true
    platinumTables?: true
    _all?: true
  }

  export type EventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Event to aggregate.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Events
    **/
    _count?: true | EventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EventMaxAggregateInputType
  }

  export type GetEventAggregateType<T extends EventAggregateArgs> = {
        [P in keyof T & keyof AggregateEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEvent[P]>
      : GetScalarType<T[P], AggregateEvent[P]>
  }




  export type EventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EventWhereInput
    orderBy?: EventOrderByWithAggregationInput | EventOrderByWithAggregationInput[]
    by: EventScalarFieldEnum[] | EventScalarFieldEnum
    having?: EventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EventCountAggregateInputType | true
    _avg?: EventAvgAggregateInputType
    _sum?: EventSumAggregateInputType
    _min?: EventMinAggregateInputType
    _max?: EventMaxAggregateInputType
  }

  export type EventGroupByOutputType = {
    id: string
    name: string
    startsAt: Date | null
    endsAt: Date | null
    totalTables: number
    studentRegistrationOpensAt: Date | null
    studentRegistrationClosesAt: Date | null
    studentRegistrationMode: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt: Date | null
    employerRegistrationClosesAt: Date | null
    employerRegistrationMode: $Enums.StudentRegistrationMode
    slotWindowStartMinutes: number
    slotWindowEndMinutes: number
    slotIntervalMinutes: number
    silverPriceCents: number
    goldPriceCents: number
    platinumPriceCents: number
    silverTables: number
    goldTables: number
    platinumTables: number
    _count: EventCountAggregateOutputType | null
    _avg: EventAvgAggregateOutputType | null
    _sum: EventSumAggregateOutputType | null
    _min: EventMinAggregateOutputType | null
    _max: EventMaxAggregateOutputType | null
  }

  type GetEventGroupByPayload<T extends EventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EventGroupByOutputType[P]>
            : GetScalarType<T[P], EventGroupByOutputType[P]>
        }
      >
    >


  export type EventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    startsAt?: boolean
    endsAt?: boolean
    totalTables?: boolean
    studentRegistrationOpensAt?: boolean
    studentRegistrationClosesAt?: boolean
    studentRegistrationMode?: boolean
    employerRegistrationOpensAt?: boolean
    employerRegistrationClosesAt?: boolean
    employerRegistrationMode?: boolean
    slotWindowStartMinutes?: boolean
    slotWindowEndMinutes?: boolean
    slotIntervalMinutes?: boolean
    silverPriceCents?: boolean
    goldPriceCents?: boolean
    platinumPriceCents?: boolean
    silverTables?: boolean
    goldTables?: boolean
    platinumTables?: boolean
    timeSlots?: boolean | Event$timeSlotsArgs<ExtArgs>
    registrations?: boolean | Event$registrationsArgs<ExtArgs>
    holds?: boolean | Event$holdsArgs<ExtArgs>
    sponsorships?: boolean | Event$sponsorshipsArgs<ExtArgs>
    _count?: boolean | EventCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["event"]>

  export type EventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    startsAt?: boolean
    endsAt?: boolean
    totalTables?: boolean
    studentRegistrationOpensAt?: boolean
    studentRegistrationClosesAt?: boolean
    studentRegistrationMode?: boolean
    employerRegistrationOpensAt?: boolean
    employerRegistrationClosesAt?: boolean
    employerRegistrationMode?: boolean
    slotWindowStartMinutes?: boolean
    slotWindowEndMinutes?: boolean
    slotIntervalMinutes?: boolean
    silverPriceCents?: boolean
    goldPriceCents?: boolean
    platinumPriceCents?: boolean
    silverTables?: boolean
    goldTables?: boolean
    platinumTables?: boolean
  }, ExtArgs["result"]["event"]>

  export type EventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    startsAt?: boolean
    endsAt?: boolean
    totalTables?: boolean
    studentRegistrationOpensAt?: boolean
    studentRegistrationClosesAt?: boolean
    studentRegistrationMode?: boolean
    employerRegistrationOpensAt?: boolean
    employerRegistrationClosesAt?: boolean
    employerRegistrationMode?: boolean
    slotWindowStartMinutes?: boolean
    slotWindowEndMinutes?: boolean
    slotIntervalMinutes?: boolean
    silverPriceCents?: boolean
    goldPriceCents?: boolean
    platinumPriceCents?: boolean
    silverTables?: boolean
    goldTables?: boolean
    platinumTables?: boolean
  }, ExtArgs["result"]["event"]>

  export type EventSelectScalar = {
    id?: boolean
    name?: boolean
    startsAt?: boolean
    endsAt?: boolean
    totalTables?: boolean
    studentRegistrationOpensAt?: boolean
    studentRegistrationClosesAt?: boolean
    studentRegistrationMode?: boolean
    employerRegistrationOpensAt?: boolean
    employerRegistrationClosesAt?: boolean
    employerRegistrationMode?: boolean
    slotWindowStartMinutes?: boolean
    slotWindowEndMinutes?: boolean
    slotIntervalMinutes?: boolean
    silverPriceCents?: boolean
    goldPriceCents?: boolean
    platinumPriceCents?: boolean
    silverTables?: boolean
    goldTables?: boolean
    platinumTables?: boolean
  }

  export type EventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "startsAt" | "endsAt" | "totalTables" | "studentRegistrationOpensAt" | "studentRegistrationClosesAt" | "studentRegistrationMode" | "employerRegistrationOpensAt" | "employerRegistrationClosesAt" | "employerRegistrationMode" | "slotWindowStartMinutes" | "slotWindowEndMinutes" | "slotIntervalMinutes" | "silverPriceCents" | "goldPriceCents" | "platinumPriceCents" | "silverTables" | "goldTables" | "platinumTables", ExtArgs["result"]["event"]>
  export type EventInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    timeSlots?: boolean | Event$timeSlotsArgs<ExtArgs>
    registrations?: boolean | Event$registrationsArgs<ExtArgs>
    holds?: boolean | Event$holdsArgs<ExtArgs>
    sponsorships?: boolean | Event$sponsorshipsArgs<ExtArgs>
    _count?: boolean | EventCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EventIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type EventIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $EventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Event"
    objects: {
      timeSlots: Prisma.$CompanyTimeSlotPayload<ExtArgs>[]
      registrations: Prisma.$StudentRegistrationPayload<ExtArgs>[]
      holds: Prisma.$SponsorshipHoldPayload<ExtArgs>[]
      sponsorships: Prisma.$SponsorshipPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      startsAt: Date | null
      endsAt: Date | null
      totalTables: number
      studentRegistrationOpensAt: Date | null
      studentRegistrationClosesAt: Date | null
      studentRegistrationMode: $Enums.StudentRegistrationMode
      employerRegistrationOpensAt: Date | null
      employerRegistrationClosesAt: Date | null
      employerRegistrationMode: $Enums.StudentRegistrationMode
      /**
       * Minutes from UTC midnight on the event day (e.g. 790 = 1:10 PM)
       */
      slotWindowStartMinutes: number
      slotWindowEndMinutes: number
      slotIntervalMinutes: number
      silverPriceCents: number
      goldPriceCents: number
      platinumPriceCents: number
      silverTables: number
      goldTables: number
      platinumTables: number
    }, ExtArgs["result"]["event"]>
    composites: {}
  }

  type EventGetPayload<S extends boolean | null | undefined | EventDefaultArgs> = $Result.GetResult<Prisma.$EventPayload, S>

  type EventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EventCountAggregateInputType | true
    }

  export interface EventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Event'], meta: { name: 'Event' } }
    /**
     * Find zero or one Event that matches the filter.
     * @param {EventFindUniqueArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EventFindUniqueArgs>(args: SelectSubset<T, EventFindUniqueArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Event that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EventFindUniqueOrThrowArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EventFindUniqueOrThrowArgs>(args: SelectSubset<T, EventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Event that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindFirstArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EventFindFirstArgs>(args?: SelectSubset<T, EventFindFirstArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Event that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindFirstOrThrowArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EventFindFirstOrThrowArgs>(args?: SelectSubset<T, EventFindFirstOrThrowArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Events that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Events
     * const events = await prisma.event.findMany()
     * 
     * // Get first 10 Events
     * const events = await prisma.event.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const eventWithIdOnly = await prisma.event.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EventFindManyArgs>(args?: SelectSubset<T, EventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Event.
     * @param {EventCreateArgs} args - Arguments to create a Event.
     * @example
     * // Create one Event
     * const Event = await prisma.event.create({
     *   data: {
     *     // ... data to create a Event
     *   }
     * })
     * 
     */
    create<T extends EventCreateArgs>(args: SelectSubset<T, EventCreateArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Events.
     * @param {EventCreateManyArgs} args - Arguments to create many Events.
     * @example
     * // Create many Events
     * const event = await prisma.event.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EventCreateManyArgs>(args?: SelectSubset<T, EventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Events and returns the data saved in the database.
     * @param {EventCreateManyAndReturnArgs} args - Arguments to create many Events.
     * @example
     * // Create many Events
     * const event = await prisma.event.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Events and only return the `id`
     * const eventWithIdOnly = await prisma.event.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EventCreateManyAndReturnArgs>(args?: SelectSubset<T, EventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Event.
     * @param {EventDeleteArgs} args - Arguments to delete one Event.
     * @example
     * // Delete one Event
     * const Event = await prisma.event.delete({
     *   where: {
     *     // ... filter to delete one Event
     *   }
     * })
     * 
     */
    delete<T extends EventDeleteArgs>(args: SelectSubset<T, EventDeleteArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Event.
     * @param {EventUpdateArgs} args - Arguments to update one Event.
     * @example
     * // Update one Event
     * const event = await prisma.event.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EventUpdateArgs>(args: SelectSubset<T, EventUpdateArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Events.
     * @param {EventDeleteManyArgs} args - Arguments to filter Events to delete.
     * @example
     * // Delete a few Events
     * const { count } = await prisma.event.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EventDeleteManyArgs>(args?: SelectSubset<T, EventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Events.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Events
     * const event = await prisma.event.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EventUpdateManyArgs>(args: SelectSubset<T, EventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Events and returns the data updated in the database.
     * @param {EventUpdateManyAndReturnArgs} args - Arguments to update many Events.
     * @example
     * // Update many Events
     * const event = await prisma.event.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Events and only return the `id`
     * const eventWithIdOnly = await prisma.event.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EventUpdateManyAndReturnArgs>(args: SelectSubset<T, EventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Event.
     * @param {EventUpsertArgs} args - Arguments to update or create a Event.
     * @example
     * // Update or create a Event
     * const event = await prisma.event.upsert({
     *   create: {
     *     // ... data to create a Event
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Event we want to update
     *   }
     * })
     */
    upsert<T extends EventUpsertArgs>(args: SelectSubset<T, EventUpsertArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Events.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventCountArgs} args - Arguments to filter Events to count.
     * @example
     * // Count the number of Events
     * const count = await prisma.event.count({
     *   where: {
     *     // ... the filter for the Events we want to count
     *   }
     * })
    **/
    count<T extends EventCountArgs>(
      args?: Subset<T, EventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Event.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EventAggregateArgs>(args: Subset<T, EventAggregateArgs>): Prisma.PrismaPromise<GetEventAggregateType<T>>

    /**
     * Group by Event.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EventGroupByArgs['orderBy'] }
        : { orderBy?: EventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Event model
   */
  readonly fields: EventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Event.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    timeSlots<T extends Event$timeSlotsArgs<ExtArgs> = {}>(args?: Subset<T, Event$timeSlotsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    registrations<T extends Event$registrationsArgs<ExtArgs> = {}>(args?: Subset<T, Event$registrationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    holds<T extends Event$holdsArgs<ExtArgs> = {}>(args?: Subset<T, Event$holdsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    sponsorships<T extends Event$sponsorshipsArgs<ExtArgs> = {}>(args?: Subset<T, Event$sponsorshipsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Event model
   */
  interface EventFieldRefs {
    readonly id: FieldRef<"Event", 'String'>
    readonly name: FieldRef<"Event", 'String'>
    readonly startsAt: FieldRef<"Event", 'DateTime'>
    readonly endsAt: FieldRef<"Event", 'DateTime'>
    readonly totalTables: FieldRef<"Event", 'Int'>
    readonly studentRegistrationOpensAt: FieldRef<"Event", 'DateTime'>
    readonly studentRegistrationClosesAt: FieldRef<"Event", 'DateTime'>
    readonly studentRegistrationMode: FieldRef<"Event", 'StudentRegistrationMode'>
    readonly employerRegistrationOpensAt: FieldRef<"Event", 'DateTime'>
    readonly employerRegistrationClosesAt: FieldRef<"Event", 'DateTime'>
    readonly employerRegistrationMode: FieldRef<"Event", 'StudentRegistrationMode'>
    readonly slotWindowStartMinutes: FieldRef<"Event", 'Int'>
    readonly slotWindowEndMinutes: FieldRef<"Event", 'Int'>
    readonly slotIntervalMinutes: FieldRef<"Event", 'Int'>
    readonly silverPriceCents: FieldRef<"Event", 'Int'>
    readonly goldPriceCents: FieldRef<"Event", 'Int'>
    readonly platinumPriceCents: FieldRef<"Event", 'Int'>
    readonly silverTables: FieldRef<"Event", 'Int'>
    readonly goldTables: FieldRef<"Event", 'Int'>
    readonly platinumTables: FieldRef<"Event", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Event findUnique
   */
  export type EventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event findUniqueOrThrow
   */
  export type EventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event findFirst
   */
  export type EventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Events.
     */
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event findFirstOrThrow
   */
  export type EventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Events.
     */
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event findMany
   */
  export type EventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Events to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event create
   */
  export type EventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The data needed to create a Event.
     */
    data: XOR<EventCreateInput, EventUncheckedCreateInput>
  }

  /**
   * Event createMany
   */
  export type EventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Events.
     */
    data: EventCreateManyInput | EventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Event createManyAndReturn
   */
  export type EventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * The data used to create many Events.
     */
    data: EventCreateManyInput | EventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Event update
   */
  export type EventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The data needed to update a Event.
     */
    data: XOR<EventUpdateInput, EventUncheckedUpdateInput>
    /**
     * Choose, which Event to update.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event updateMany
   */
  export type EventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Events.
     */
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyInput>
    /**
     * Filter which Events to update
     */
    where?: EventWhereInput
    /**
     * Limit how many Events to update.
     */
    limit?: number
  }

  /**
   * Event updateManyAndReturn
   */
  export type EventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * The data used to update Events.
     */
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyInput>
    /**
     * Filter which Events to update
     */
    where?: EventWhereInput
    /**
     * Limit how many Events to update.
     */
    limit?: number
  }

  /**
   * Event upsert
   */
  export type EventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The filter to search for the Event to update in case it exists.
     */
    where: EventWhereUniqueInput
    /**
     * In case the Event found by the `where` argument doesn't exist, create a new Event with this data.
     */
    create: XOR<EventCreateInput, EventUncheckedCreateInput>
    /**
     * In case the Event was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EventUpdateInput, EventUncheckedUpdateInput>
  }

  /**
   * Event delete
   */
  export type EventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter which Event to delete.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event deleteMany
   */
  export type EventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Events to delete
     */
    where?: EventWhereInput
    /**
     * Limit how many Events to delete.
     */
    limit?: number
  }

  /**
   * Event.timeSlots
   */
  export type Event$timeSlotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    where?: CompanyTimeSlotWhereInput
    orderBy?: CompanyTimeSlotOrderByWithRelationInput | CompanyTimeSlotOrderByWithRelationInput[]
    cursor?: CompanyTimeSlotWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CompanyTimeSlotScalarFieldEnum | CompanyTimeSlotScalarFieldEnum[]
  }

  /**
   * Event.registrations
   */
  export type Event$registrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    where?: StudentRegistrationWhereInput
    orderBy?: StudentRegistrationOrderByWithRelationInput | StudentRegistrationOrderByWithRelationInput[]
    cursor?: StudentRegistrationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentRegistrationScalarFieldEnum | StudentRegistrationScalarFieldEnum[]
  }

  /**
   * Event.holds
   */
  export type Event$holdsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    where?: SponsorshipHoldWhereInput
    orderBy?: SponsorshipHoldOrderByWithRelationInput | SponsorshipHoldOrderByWithRelationInput[]
    cursor?: SponsorshipHoldWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SponsorshipHoldScalarFieldEnum | SponsorshipHoldScalarFieldEnum[]
  }

  /**
   * Event.sponsorships
   */
  export type Event$sponsorshipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    where?: SponsorshipWhereInput
    orderBy?: SponsorshipOrderByWithRelationInput | SponsorshipOrderByWithRelationInput[]
    cursor?: SponsorshipWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SponsorshipScalarFieldEnum | SponsorshipScalarFieldEnum[]
  }

  /**
   * Event without action
   */
  export type EventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
  }


  /**
   * Model CompanyTimeSlot
   */

  export type AggregateCompanyTimeSlot = {
    _count: CompanyTimeSlotCountAggregateOutputType | null
    _avg: CompanyTimeSlotAvgAggregateOutputType | null
    _sum: CompanyTimeSlotSumAggregateOutputType | null
    _min: CompanyTimeSlotMinAggregateOutputType | null
    _max: CompanyTimeSlotMaxAggregateOutputType | null
  }

  export type CompanyTimeSlotAvgAggregateOutputType = {
    tableNumber: number | null
  }

  export type CompanyTimeSlotSumAggregateOutputType = {
    tableNumber: number | null
  }

  export type CompanyTimeSlotMinAggregateOutputType = {
    id: string | null
    eventId: string | null
    companyId: string | null
    tableNumber: number | null
    label: string | null
    startsAt: Date | null
    endsAt: Date | null
    slotKind: $Enums.CompanySlotKind | null
    adminBlockReason: string | null
  }

  export type CompanyTimeSlotMaxAggregateOutputType = {
    id: string | null
    eventId: string | null
    companyId: string | null
    tableNumber: number | null
    label: string | null
    startsAt: Date | null
    endsAt: Date | null
    slotKind: $Enums.CompanySlotKind | null
    adminBlockReason: string | null
  }

  export type CompanyTimeSlotCountAggregateOutputType = {
    id: number
    eventId: number
    companyId: number
    tableNumber: number
    label: number
    startsAt: number
    endsAt: number
    slotKind: number
    adminBlockReason: number
    _all: number
  }


  export type CompanyTimeSlotAvgAggregateInputType = {
    tableNumber?: true
  }

  export type CompanyTimeSlotSumAggregateInputType = {
    tableNumber?: true
  }

  export type CompanyTimeSlotMinAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tableNumber?: true
    label?: true
    startsAt?: true
    endsAt?: true
    slotKind?: true
    adminBlockReason?: true
  }

  export type CompanyTimeSlotMaxAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tableNumber?: true
    label?: true
    startsAt?: true
    endsAt?: true
    slotKind?: true
    adminBlockReason?: true
  }

  export type CompanyTimeSlotCountAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tableNumber?: true
    label?: true
    startsAt?: true
    endsAt?: true
    slotKind?: true
    adminBlockReason?: true
    _all?: true
  }

  export type CompanyTimeSlotAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CompanyTimeSlot to aggregate.
     */
    where?: CompanyTimeSlotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CompanyTimeSlots to fetch.
     */
    orderBy?: CompanyTimeSlotOrderByWithRelationInput | CompanyTimeSlotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CompanyTimeSlotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CompanyTimeSlots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CompanyTimeSlots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CompanyTimeSlots
    **/
    _count?: true | CompanyTimeSlotCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CompanyTimeSlotAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CompanyTimeSlotSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CompanyTimeSlotMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CompanyTimeSlotMaxAggregateInputType
  }

  export type GetCompanyTimeSlotAggregateType<T extends CompanyTimeSlotAggregateArgs> = {
        [P in keyof T & keyof AggregateCompanyTimeSlot]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCompanyTimeSlot[P]>
      : GetScalarType<T[P], AggregateCompanyTimeSlot[P]>
  }




  export type CompanyTimeSlotGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyTimeSlotWhereInput
    orderBy?: CompanyTimeSlotOrderByWithAggregationInput | CompanyTimeSlotOrderByWithAggregationInput[]
    by: CompanyTimeSlotScalarFieldEnum[] | CompanyTimeSlotScalarFieldEnum
    having?: CompanyTimeSlotScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CompanyTimeSlotCountAggregateInputType | true
    _avg?: CompanyTimeSlotAvgAggregateInputType
    _sum?: CompanyTimeSlotSumAggregateInputType
    _min?: CompanyTimeSlotMinAggregateInputType
    _max?: CompanyTimeSlotMaxAggregateInputType
  }

  export type CompanyTimeSlotGroupByOutputType = {
    id: string
    eventId: string
    companyId: string
    tableNumber: number
    label: string
    startsAt: Date
    endsAt: Date
    slotKind: $Enums.CompanySlotKind
    adminBlockReason: string | null
    _count: CompanyTimeSlotCountAggregateOutputType | null
    _avg: CompanyTimeSlotAvgAggregateOutputType | null
    _sum: CompanyTimeSlotSumAggregateOutputType | null
    _min: CompanyTimeSlotMinAggregateOutputType | null
    _max: CompanyTimeSlotMaxAggregateOutputType | null
  }

  type GetCompanyTimeSlotGroupByPayload<T extends CompanyTimeSlotGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CompanyTimeSlotGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CompanyTimeSlotGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CompanyTimeSlotGroupByOutputType[P]>
            : GetScalarType<T[P], CompanyTimeSlotGroupByOutputType[P]>
        }
      >
    >


  export type CompanyTimeSlotSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tableNumber?: boolean
    label?: boolean
    startsAt?: boolean
    endsAt?: boolean
    slotKind?: boolean
    adminBlockReason?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
    booking?: boolean | CompanyTimeSlot$bookingArgs<ExtArgs>
  }, ExtArgs["result"]["companyTimeSlot"]>

  export type CompanyTimeSlotSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tableNumber?: boolean
    label?: boolean
    startsAt?: boolean
    endsAt?: boolean
    slotKind?: boolean
    adminBlockReason?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["companyTimeSlot"]>

  export type CompanyTimeSlotSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tableNumber?: boolean
    label?: boolean
    startsAt?: boolean
    endsAt?: boolean
    slotKind?: boolean
    adminBlockReason?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["companyTimeSlot"]>

  export type CompanyTimeSlotSelectScalar = {
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tableNumber?: boolean
    label?: boolean
    startsAt?: boolean
    endsAt?: boolean
    slotKind?: boolean
    adminBlockReason?: boolean
  }

  export type CompanyTimeSlotOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventId" | "companyId" | "tableNumber" | "label" | "startsAt" | "endsAt" | "slotKind" | "adminBlockReason", ExtArgs["result"]["companyTimeSlot"]>
  export type CompanyTimeSlotInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
    booking?: boolean | CompanyTimeSlot$bookingArgs<ExtArgs>
  }
  export type CompanyTimeSlotIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type CompanyTimeSlotIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }

  export type $CompanyTimeSlotPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CompanyTimeSlot"
    objects: {
      event: Prisma.$EventPayload<ExtArgs>
      company: Prisma.$CompanyPayload<ExtArgs>
      booking: Prisma.$StudentSlotBookingPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      eventId: string
      companyId: string
      /**
       * Parallel interview table (1 = single-table company; 2 = second platinum table).
       */
      tableNumber: number
      label: string
      startsAt: Date
      endsAt: Date
      slotKind: $Enums.CompanySlotKind
      /**
       * Shown to admins only when slot is blocked/break
       */
      adminBlockReason: string | null
    }, ExtArgs["result"]["companyTimeSlot"]>
    composites: {}
  }

  type CompanyTimeSlotGetPayload<S extends boolean | null | undefined | CompanyTimeSlotDefaultArgs> = $Result.GetResult<Prisma.$CompanyTimeSlotPayload, S>

  type CompanyTimeSlotCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CompanyTimeSlotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CompanyTimeSlotCountAggregateInputType | true
    }

  export interface CompanyTimeSlotDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CompanyTimeSlot'], meta: { name: 'CompanyTimeSlot' } }
    /**
     * Find zero or one CompanyTimeSlot that matches the filter.
     * @param {CompanyTimeSlotFindUniqueArgs} args - Arguments to find a CompanyTimeSlot
     * @example
     * // Get one CompanyTimeSlot
     * const companyTimeSlot = await prisma.companyTimeSlot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CompanyTimeSlotFindUniqueArgs>(args: SelectSubset<T, CompanyTimeSlotFindUniqueArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CompanyTimeSlot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CompanyTimeSlotFindUniqueOrThrowArgs} args - Arguments to find a CompanyTimeSlot
     * @example
     * // Get one CompanyTimeSlot
     * const companyTimeSlot = await prisma.companyTimeSlot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CompanyTimeSlotFindUniqueOrThrowArgs>(args: SelectSubset<T, CompanyTimeSlotFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CompanyTimeSlot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyTimeSlotFindFirstArgs} args - Arguments to find a CompanyTimeSlot
     * @example
     * // Get one CompanyTimeSlot
     * const companyTimeSlot = await prisma.companyTimeSlot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CompanyTimeSlotFindFirstArgs>(args?: SelectSubset<T, CompanyTimeSlotFindFirstArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CompanyTimeSlot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyTimeSlotFindFirstOrThrowArgs} args - Arguments to find a CompanyTimeSlot
     * @example
     * // Get one CompanyTimeSlot
     * const companyTimeSlot = await prisma.companyTimeSlot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CompanyTimeSlotFindFirstOrThrowArgs>(args?: SelectSubset<T, CompanyTimeSlotFindFirstOrThrowArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CompanyTimeSlots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyTimeSlotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CompanyTimeSlots
     * const companyTimeSlots = await prisma.companyTimeSlot.findMany()
     * 
     * // Get first 10 CompanyTimeSlots
     * const companyTimeSlots = await prisma.companyTimeSlot.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const companyTimeSlotWithIdOnly = await prisma.companyTimeSlot.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CompanyTimeSlotFindManyArgs>(args?: SelectSubset<T, CompanyTimeSlotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CompanyTimeSlot.
     * @param {CompanyTimeSlotCreateArgs} args - Arguments to create a CompanyTimeSlot.
     * @example
     * // Create one CompanyTimeSlot
     * const CompanyTimeSlot = await prisma.companyTimeSlot.create({
     *   data: {
     *     // ... data to create a CompanyTimeSlot
     *   }
     * })
     * 
     */
    create<T extends CompanyTimeSlotCreateArgs>(args: SelectSubset<T, CompanyTimeSlotCreateArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CompanyTimeSlots.
     * @param {CompanyTimeSlotCreateManyArgs} args - Arguments to create many CompanyTimeSlots.
     * @example
     * // Create many CompanyTimeSlots
     * const companyTimeSlot = await prisma.companyTimeSlot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CompanyTimeSlotCreateManyArgs>(args?: SelectSubset<T, CompanyTimeSlotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CompanyTimeSlots and returns the data saved in the database.
     * @param {CompanyTimeSlotCreateManyAndReturnArgs} args - Arguments to create many CompanyTimeSlots.
     * @example
     * // Create many CompanyTimeSlots
     * const companyTimeSlot = await prisma.companyTimeSlot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CompanyTimeSlots and only return the `id`
     * const companyTimeSlotWithIdOnly = await prisma.companyTimeSlot.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CompanyTimeSlotCreateManyAndReturnArgs>(args?: SelectSubset<T, CompanyTimeSlotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CompanyTimeSlot.
     * @param {CompanyTimeSlotDeleteArgs} args - Arguments to delete one CompanyTimeSlot.
     * @example
     * // Delete one CompanyTimeSlot
     * const CompanyTimeSlot = await prisma.companyTimeSlot.delete({
     *   where: {
     *     // ... filter to delete one CompanyTimeSlot
     *   }
     * })
     * 
     */
    delete<T extends CompanyTimeSlotDeleteArgs>(args: SelectSubset<T, CompanyTimeSlotDeleteArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CompanyTimeSlot.
     * @param {CompanyTimeSlotUpdateArgs} args - Arguments to update one CompanyTimeSlot.
     * @example
     * // Update one CompanyTimeSlot
     * const companyTimeSlot = await prisma.companyTimeSlot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CompanyTimeSlotUpdateArgs>(args: SelectSubset<T, CompanyTimeSlotUpdateArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CompanyTimeSlots.
     * @param {CompanyTimeSlotDeleteManyArgs} args - Arguments to filter CompanyTimeSlots to delete.
     * @example
     * // Delete a few CompanyTimeSlots
     * const { count } = await prisma.companyTimeSlot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CompanyTimeSlotDeleteManyArgs>(args?: SelectSubset<T, CompanyTimeSlotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CompanyTimeSlots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyTimeSlotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CompanyTimeSlots
     * const companyTimeSlot = await prisma.companyTimeSlot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CompanyTimeSlotUpdateManyArgs>(args: SelectSubset<T, CompanyTimeSlotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CompanyTimeSlots and returns the data updated in the database.
     * @param {CompanyTimeSlotUpdateManyAndReturnArgs} args - Arguments to update many CompanyTimeSlots.
     * @example
     * // Update many CompanyTimeSlots
     * const companyTimeSlot = await prisma.companyTimeSlot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CompanyTimeSlots and only return the `id`
     * const companyTimeSlotWithIdOnly = await prisma.companyTimeSlot.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CompanyTimeSlotUpdateManyAndReturnArgs>(args: SelectSubset<T, CompanyTimeSlotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CompanyTimeSlot.
     * @param {CompanyTimeSlotUpsertArgs} args - Arguments to update or create a CompanyTimeSlot.
     * @example
     * // Update or create a CompanyTimeSlot
     * const companyTimeSlot = await prisma.companyTimeSlot.upsert({
     *   create: {
     *     // ... data to create a CompanyTimeSlot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CompanyTimeSlot we want to update
     *   }
     * })
     */
    upsert<T extends CompanyTimeSlotUpsertArgs>(args: SelectSubset<T, CompanyTimeSlotUpsertArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CompanyTimeSlots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyTimeSlotCountArgs} args - Arguments to filter CompanyTimeSlots to count.
     * @example
     * // Count the number of CompanyTimeSlots
     * const count = await prisma.companyTimeSlot.count({
     *   where: {
     *     // ... the filter for the CompanyTimeSlots we want to count
     *   }
     * })
    **/
    count<T extends CompanyTimeSlotCountArgs>(
      args?: Subset<T, CompanyTimeSlotCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CompanyTimeSlotCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CompanyTimeSlot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyTimeSlotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CompanyTimeSlotAggregateArgs>(args: Subset<T, CompanyTimeSlotAggregateArgs>): Prisma.PrismaPromise<GetCompanyTimeSlotAggregateType<T>>

    /**
     * Group by CompanyTimeSlot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyTimeSlotGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CompanyTimeSlotGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CompanyTimeSlotGroupByArgs['orderBy'] }
        : { orderBy?: CompanyTimeSlotGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CompanyTimeSlotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompanyTimeSlotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CompanyTimeSlot model
   */
  readonly fields: CompanyTimeSlotFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CompanyTimeSlot.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CompanyTimeSlotClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    company<T extends CompanyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyDefaultArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    booking<T extends CompanyTimeSlot$bookingArgs<ExtArgs> = {}>(args?: Subset<T, CompanyTimeSlot$bookingArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CompanyTimeSlot model
   */
  interface CompanyTimeSlotFieldRefs {
    readonly id: FieldRef<"CompanyTimeSlot", 'String'>
    readonly eventId: FieldRef<"CompanyTimeSlot", 'String'>
    readonly companyId: FieldRef<"CompanyTimeSlot", 'String'>
    readonly tableNumber: FieldRef<"CompanyTimeSlot", 'Int'>
    readonly label: FieldRef<"CompanyTimeSlot", 'String'>
    readonly startsAt: FieldRef<"CompanyTimeSlot", 'DateTime'>
    readonly endsAt: FieldRef<"CompanyTimeSlot", 'DateTime'>
    readonly slotKind: FieldRef<"CompanyTimeSlot", 'CompanySlotKind'>
    readonly adminBlockReason: FieldRef<"CompanyTimeSlot", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CompanyTimeSlot findUnique
   */
  export type CompanyTimeSlotFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * Filter, which CompanyTimeSlot to fetch.
     */
    where: CompanyTimeSlotWhereUniqueInput
  }

  /**
   * CompanyTimeSlot findUniqueOrThrow
   */
  export type CompanyTimeSlotFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * Filter, which CompanyTimeSlot to fetch.
     */
    where: CompanyTimeSlotWhereUniqueInput
  }

  /**
   * CompanyTimeSlot findFirst
   */
  export type CompanyTimeSlotFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * Filter, which CompanyTimeSlot to fetch.
     */
    where?: CompanyTimeSlotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CompanyTimeSlots to fetch.
     */
    orderBy?: CompanyTimeSlotOrderByWithRelationInput | CompanyTimeSlotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CompanyTimeSlots.
     */
    cursor?: CompanyTimeSlotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CompanyTimeSlots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CompanyTimeSlots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CompanyTimeSlots.
     */
    distinct?: CompanyTimeSlotScalarFieldEnum | CompanyTimeSlotScalarFieldEnum[]
  }

  /**
   * CompanyTimeSlot findFirstOrThrow
   */
  export type CompanyTimeSlotFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * Filter, which CompanyTimeSlot to fetch.
     */
    where?: CompanyTimeSlotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CompanyTimeSlots to fetch.
     */
    orderBy?: CompanyTimeSlotOrderByWithRelationInput | CompanyTimeSlotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CompanyTimeSlots.
     */
    cursor?: CompanyTimeSlotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CompanyTimeSlots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CompanyTimeSlots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CompanyTimeSlots.
     */
    distinct?: CompanyTimeSlotScalarFieldEnum | CompanyTimeSlotScalarFieldEnum[]
  }

  /**
   * CompanyTimeSlot findMany
   */
  export type CompanyTimeSlotFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * Filter, which CompanyTimeSlots to fetch.
     */
    where?: CompanyTimeSlotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CompanyTimeSlots to fetch.
     */
    orderBy?: CompanyTimeSlotOrderByWithRelationInput | CompanyTimeSlotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CompanyTimeSlots.
     */
    cursor?: CompanyTimeSlotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CompanyTimeSlots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CompanyTimeSlots.
     */
    skip?: number
    distinct?: CompanyTimeSlotScalarFieldEnum | CompanyTimeSlotScalarFieldEnum[]
  }

  /**
   * CompanyTimeSlot create
   */
  export type CompanyTimeSlotCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * The data needed to create a CompanyTimeSlot.
     */
    data: XOR<CompanyTimeSlotCreateInput, CompanyTimeSlotUncheckedCreateInput>
  }

  /**
   * CompanyTimeSlot createMany
   */
  export type CompanyTimeSlotCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CompanyTimeSlots.
     */
    data: CompanyTimeSlotCreateManyInput | CompanyTimeSlotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CompanyTimeSlot createManyAndReturn
   */
  export type CompanyTimeSlotCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * The data used to create many CompanyTimeSlots.
     */
    data: CompanyTimeSlotCreateManyInput | CompanyTimeSlotCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CompanyTimeSlot update
   */
  export type CompanyTimeSlotUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * The data needed to update a CompanyTimeSlot.
     */
    data: XOR<CompanyTimeSlotUpdateInput, CompanyTimeSlotUncheckedUpdateInput>
    /**
     * Choose, which CompanyTimeSlot to update.
     */
    where: CompanyTimeSlotWhereUniqueInput
  }

  /**
   * CompanyTimeSlot updateMany
   */
  export type CompanyTimeSlotUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CompanyTimeSlots.
     */
    data: XOR<CompanyTimeSlotUpdateManyMutationInput, CompanyTimeSlotUncheckedUpdateManyInput>
    /**
     * Filter which CompanyTimeSlots to update
     */
    where?: CompanyTimeSlotWhereInput
    /**
     * Limit how many CompanyTimeSlots to update.
     */
    limit?: number
  }

  /**
   * CompanyTimeSlot updateManyAndReturn
   */
  export type CompanyTimeSlotUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * The data used to update CompanyTimeSlots.
     */
    data: XOR<CompanyTimeSlotUpdateManyMutationInput, CompanyTimeSlotUncheckedUpdateManyInput>
    /**
     * Filter which CompanyTimeSlots to update
     */
    where?: CompanyTimeSlotWhereInput
    /**
     * Limit how many CompanyTimeSlots to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CompanyTimeSlot upsert
   */
  export type CompanyTimeSlotUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * The filter to search for the CompanyTimeSlot to update in case it exists.
     */
    where: CompanyTimeSlotWhereUniqueInput
    /**
     * In case the CompanyTimeSlot found by the `where` argument doesn't exist, create a new CompanyTimeSlot with this data.
     */
    create: XOR<CompanyTimeSlotCreateInput, CompanyTimeSlotUncheckedCreateInput>
    /**
     * In case the CompanyTimeSlot was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CompanyTimeSlotUpdateInput, CompanyTimeSlotUncheckedUpdateInput>
  }

  /**
   * CompanyTimeSlot delete
   */
  export type CompanyTimeSlotDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
    /**
     * Filter which CompanyTimeSlot to delete.
     */
    where: CompanyTimeSlotWhereUniqueInput
  }

  /**
   * CompanyTimeSlot deleteMany
   */
  export type CompanyTimeSlotDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CompanyTimeSlots to delete
     */
    where?: CompanyTimeSlotWhereInput
    /**
     * Limit how many CompanyTimeSlots to delete.
     */
    limit?: number
  }

  /**
   * CompanyTimeSlot.booking
   */
  export type CompanyTimeSlot$bookingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    where?: StudentSlotBookingWhereInput
  }

  /**
   * CompanyTimeSlot without action
   */
  export type CompanyTimeSlotDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyTimeSlot
     */
    select?: CompanyTimeSlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyTimeSlot
     */
    omit?: CompanyTimeSlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyTimeSlotInclude<ExtArgs> | null
  }


  /**
   * Model StudentRegistration
   */

  export type AggregateStudentRegistration = {
    _count: StudentRegistrationCountAggregateOutputType | null
    _min: StudentRegistrationMinAggregateOutputType | null
    _max: StudentRegistrationMaxAggregateOutputType | null
  }

  export type StudentRegistrationMinAggregateOutputType = {
    id: string | null
    eventId: string | null
    studentId: string | null
    resumeObjectKey: string | null
    resumeFileName: string | null
    createdAt: Date | null
  }

  export type StudentRegistrationMaxAggregateOutputType = {
    id: string | null
    eventId: string | null
    studentId: string | null
    resumeObjectKey: string | null
    resumeFileName: string | null
    createdAt: Date | null
  }

  export type StudentRegistrationCountAggregateOutputType = {
    id: number
    eventId: number
    studentId: number
    resumeObjectKey: number
    resumeFileName: number
    createdAt: number
    _all: number
  }


  export type StudentRegistrationMinAggregateInputType = {
    id?: true
    eventId?: true
    studentId?: true
    resumeObjectKey?: true
    resumeFileName?: true
    createdAt?: true
  }

  export type StudentRegistrationMaxAggregateInputType = {
    id?: true
    eventId?: true
    studentId?: true
    resumeObjectKey?: true
    resumeFileName?: true
    createdAt?: true
  }

  export type StudentRegistrationCountAggregateInputType = {
    id?: true
    eventId?: true
    studentId?: true
    resumeObjectKey?: true
    resumeFileName?: true
    createdAt?: true
    _all?: true
  }

  export type StudentRegistrationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentRegistration to aggregate.
     */
    where?: StudentRegistrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentRegistrations to fetch.
     */
    orderBy?: StudentRegistrationOrderByWithRelationInput | StudentRegistrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentRegistrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentRegistrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentRegistrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StudentRegistrations
    **/
    _count?: true | StudentRegistrationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentRegistrationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentRegistrationMaxAggregateInputType
  }

  export type GetStudentRegistrationAggregateType<T extends StudentRegistrationAggregateArgs> = {
        [P in keyof T & keyof AggregateStudentRegistration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudentRegistration[P]>
      : GetScalarType<T[P], AggregateStudentRegistration[P]>
  }




  export type StudentRegistrationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentRegistrationWhereInput
    orderBy?: StudentRegistrationOrderByWithAggregationInput | StudentRegistrationOrderByWithAggregationInput[]
    by: StudentRegistrationScalarFieldEnum[] | StudentRegistrationScalarFieldEnum
    having?: StudentRegistrationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentRegistrationCountAggregateInputType | true
    _min?: StudentRegistrationMinAggregateInputType
    _max?: StudentRegistrationMaxAggregateInputType
  }

  export type StudentRegistrationGroupByOutputType = {
    id: string
    eventId: string
    studentId: string
    resumeObjectKey: string | null
    resumeFileName: string | null
    createdAt: Date
    _count: StudentRegistrationCountAggregateOutputType | null
    _min: StudentRegistrationMinAggregateOutputType | null
    _max: StudentRegistrationMaxAggregateOutputType | null
  }

  type GetStudentRegistrationGroupByPayload<T extends StudentRegistrationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentRegistrationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentRegistrationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentRegistrationGroupByOutputType[P]>
            : GetScalarType<T[P], StudentRegistrationGroupByOutputType[P]>
        }
      >
    >


  export type StudentRegistrationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    studentId?: boolean
    resumeObjectKey?: boolean
    resumeFileName?: boolean
    createdAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    student?: boolean | StudentProfileDefaultArgs<ExtArgs>
    bookings?: boolean | StudentRegistration$bookingsArgs<ExtArgs>
    _count?: boolean | StudentRegistrationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentRegistration"]>

  export type StudentRegistrationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    studentId?: boolean
    resumeObjectKey?: boolean
    resumeFileName?: boolean
    createdAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    student?: boolean | StudentProfileDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentRegistration"]>

  export type StudentRegistrationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    studentId?: boolean
    resumeObjectKey?: boolean
    resumeFileName?: boolean
    createdAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    student?: boolean | StudentProfileDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentRegistration"]>

  export type StudentRegistrationSelectScalar = {
    id?: boolean
    eventId?: boolean
    studentId?: boolean
    resumeObjectKey?: boolean
    resumeFileName?: boolean
    createdAt?: boolean
  }

  export type StudentRegistrationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventId" | "studentId" | "resumeObjectKey" | "resumeFileName" | "createdAt", ExtArgs["result"]["studentRegistration"]>
  export type StudentRegistrationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    student?: boolean | StudentProfileDefaultArgs<ExtArgs>
    bookings?: boolean | StudentRegistration$bookingsArgs<ExtArgs>
    _count?: boolean | StudentRegistrationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StudentRegistrationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    student?: boolean | StudentProfileDefaultArgs<ExtArgs>
  }
  export type StudentRegistrationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    student?: boolean | StudentProfileDefaultArgs<ExtArgs>
  }

  export type $StudentRegistrationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StudentRegistration"
    objects: {
      event: Prisma.$EventPayload<ExtArgs>
      student: Prisma.$StudentProfilePayload<ExtArgs>
      bookings: Prisma.$StudentSlotBookingPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      eventId: string
      studentId: string
      resumeObjectKey: string | null
      resumeFileName: string | null
      createdAt: Date
    }, ExtArgs["result"]["studentRegistration"]>
    composites: {}
  }

  type StudentRegistrationGetPayload<S extends boolean | null | undefined | StudentRegistrationDefaultArgs> = $Result.GetResult<Prisma.$StudentRegistrationPayload, S>

  type StudentRegistrationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StudentRegistrationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentRegistrationCountAggregateInputType | true
    }

  export interface StudentRegistrationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StudentRegistration'], meta: { name: 'StudentRegistration' } }
    /**
     * Find zero or one StudentRegistration that matches the filter.
     * @param {StudentRegistrationFindUniqueArgs} args - Arguments to find a StudentRegistration
     * @example
     * // Get one StudentRegistration
     * const studentRegistration = await prisma.studentRegistration.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentRegistrationFindUniqueArgs>(args: SelectSubset<T, StudentRegistrationFindUniqueArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one StudentRegistration that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudentRegistrationFindUniqueOrThrowArgs} args - Arguments to find a StudentRegistration
     * @example
     * // Get one StudentRegistration
     * const studentRegistration = await prisma.studentRegistration.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentRegistrationFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentRegistrationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StudentRegistration that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentRegistrationFindFirstArgs} args - Arguments to find a StudentRegistration
     * @example
     * // Get one StudentRegistration
     * const studentRegistration = await prisma.studentRegistration.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentRegistrationFindFirstArgs>(args?: SelectSubset<T, StudentRegistrationFindFirstArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StudentRegistration that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentRegistrationFindFirstOrThrowArgs} args - Arguments to find a StudentRegistration
     * @example
     * // Get one StudentRegistration
     * const studentRegistration = await prisma.studentRegistration.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentRegistrationFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentRegistrationFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more StudentRegistrations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentRegistrationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StudentRegistrations
     * const studentRegistrations = await prisma.studentRegistration.findMany()
     * 
     * // Get first 10 StudentRegistrations
     * const studentRegistrations = await prisma.studentRegistration.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentRegistrationWithIdOnly = await prisma.studentRegistration.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudentRegistrationFindManyArgs>(args?: SelectSubset<T, StudentRegistrationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a StudentRegistration.
     * @param {StudentRegistrationCreateArgs} args - Arguments to create a StudentRegistration.
     * @example
     * // Create one StudentRegistration
     * const StudentRegistration = await prisma.studentRegistration.create({
     *   data: {
     *     // ... data to create a StudentRegistration
     *   }
     * })
     * 
     */
    create<T extends StudentRegistrationCreateArgs>(args: SelectSubset<T, StudentRegistrationCreateArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many StudentRegistrations.
     * @param {StudentRegistrationCreateManyArgs} args - Arguments to create many StudentRegistrations.
     * @example
     * // Create many StudentRegistrations
     * const studentRegistration = await prisma.studentRegistration.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentRegistrationCreateManyArgs>(args?: SelectSubset<T, StudentRegistrationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StudentRegistrations and returns the data saved in the database.
     * @param {StudentRegistrationCreateManyAndReturnArgs} args - Arguments to create many StudentRegistrations.
     * @example
     * // Create many StudentRegistrations
     * const studentRegistration = await prisma.studentRegistration.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StudentRegistrations and only return the `id`
     * const studentRegistrationWithIdOnly = await prisma.studentRegistration.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentRegistrationCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentRegistrationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a StudentRegistration.
     * @param {StudentRegistrationDeleteArgs} args - Arguments to delete one StudentRegistration.
     * @example
     * // Delete one StudentRegistration
     * const StudentRegistration = await prisma.studentRegistration.delete({
     *   where: {
     *     // ... filter to delete one StudentRegistration
     *   }
     * })
     * 
     */
    delete<T extends StudentRegistrationDeleteArgs>(args: SelectSubset<T, StudentRegistrationDeleteArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one StudentRegistration.
     * @param {StudentRegistrationUpdateArgs} args - Arguments to update one StudentRegistration.
     * @example
     * // Update one StudentRegistration
     * const studentRegistration = await prisma.studentRegistration.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentRegistrationUpdateArgs>(args: SelectSubset<T, StudentRegistrationUpdateArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more StudentRegistrations.
     * @param {StudentRegistrationDeleteManyArgs} args - Arguments to filter StudentRegistrations to delete.
     * @example
     * // Delete a few StudentRegistrations
     * const { count } = await prisma.studentRegistration.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentRegistrationDeleteManyArgs>(args?: SelectSubset<T, StudentRegistrationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudentRegistrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentRegistrationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StudentRegistrations
     * const studentRegistration = await prisma.studentRegistration.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentRegistrationUpdateManyArgs>(args: SelectSubset<T, StudentRegistrationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudentRegistrations and returns the data updated in the database.
     * @param {StudentRegistrationUpdateManyAndReturnArgs} args - Arguments to update many StudentRegistrations.
     * @example
     * // Update many StudentRegistrations
     * const studentRegistration = await prisma.studentRegistration.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more StudentRegistrations and only return the `id`
     * const studentRegistrationWithIdOnly = await prisma.studentRegistration.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StudentRegistrationUpdateManyAndReturnArgs>(args: SelectSubset<T, StudentRegistrationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one StudentRegistration.
     * @param {StudentRegistrationUpsertArgs} args - Arguments to update or create a StudentRegistration.
     * @example
     * // Update or create a StudentRegistration
     * const studentRegistration = await prisma.studentRegistration.upsert({
     *   create: {
     *     // ... data to create a StudentRegistration
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StudentRegistration we want to update
     *   }
     * })
     */
    upsert<T extends StudentRegistrationUpsertArgs>(args: SelectSubset<T, StudentRegistrationUpsertArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of StudentRegistrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentRegistrationCountArgs} args - Arguments to filter StudentRegistrations to count.
     * @example
     * // Count the number of StudentRegistrations
     * const count = await prisma.studentRegistration.count({
     *   where: {
     *     // ... the filter for the StudentRegistrations we want to count
     *   }
     * })
    **/
    count<T extends StudentRegistrationCountArgs>(
      args?: Subset<T, StudentRegistrationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentRegistrationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StudentRegistration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentRegistrationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentRegistrationAggregateArgs>(args: Subset<T, StudentRegistrationAggregateArgs>): Prisma.PrismaPromise<GetStudentRegistrationAggregateType<T>>

    /**
     * Group by StudentRegistration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentRegistrationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentRegistrationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentRegistrationGroupByArgs['orderBy'] }
        : { orderBy?: StudentRegistrationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentRegistrationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentRegistrationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StudentRegistration model
   */
  readonly fields: StudentRegistrationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StudentRegistration.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentRegistrationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    student<T extends StudentProfileDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentProfileDefaultArgs<ExtArgs>>): Prisma__StudentProfileClient<$Result.GetResult<Prisma.$StudentProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    bookings<T extends StudentRegistration$bookingsArgs<ExtArgs> = {}>(args?: Subset<T, StudentRegistration$bookingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StudentRegistration model
   */
  interface StudentRegistrationFieldRefs {
    readonly id: FieldRef<"StudentRegistration", 'String'>
    readonly eventId: FieldRef<"StudentRegistration", 'String'>
    readonly studentId: FieldRef<"StudentRegistration", 'String'>
    readonly resumeObjectKey: FieldRef<"StudentRegistration", 'String'>
    readonly resumeFileName: FieldRef<"StudentRegistration", 'String'>
    readonly createdAt: FieldRef<"StudentRegistration", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StudentRegistration findUnique
   */
  export type StudentRegistrationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which StudentRegistration to fetch.
     */
    where: StudentRegistrationWhereUniqueInput
  }

  /**
   * StudentRegistration findUniqueOrThrow
   */
  export type StudentRegistrationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which StudentRegistration to fetch.
     */
    where: StudentRegistrationWhereUniqueInput
  }

  /**
   * StudentRegistration findFirst
   */
  export type StudentRegistrationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which StudentRegistration to fetch.
     */
    where?: StudentRegistrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentRegistrations to fetch.
     */
    orderBy?: StudentRegistrationOrderByWithRelationInput | StudentRegistrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentRegistrations.
     */
    cursor?: StudentRegistrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentRegistrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentRegistrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentRegistrations.
     */
    distinct?: StudentRegistrationScalarFieldEnum | StudentRegistrationScalarFieldEnum[]
  }

  /**
   * StudentRegistration findFirstOrThrow
   */
  export type StudentRegistrationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which StudentRegistration to fetch.
     */
    where?: StudentRegistrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentRegistrations to fetch.
     */
    orderBy?: StudentRegistrationOrderByWithRelationInput | StudentRegistrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentRegistrations.
     */
    cursor?: StudentRegistrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentRegistrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentRegistrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentRegistrations.
     */
    distinct?: StudentRegistrationScalarFieldEnum | StudentRegistrationScalarFieldEnum[]
  }

  /**
   * StudentRegistration findMany
   */
  export type StudentRegistrationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which StudentRegistrations to fetch.
     */
    where?: StudentRegistrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentRegistrations to fetch.
     */
    orderBy?: StudentRegistrationOrderByWithRelationInput | StudentRegistrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StudentRegistrations.
     */
    cursor?: StudentRegistrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentRegistrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentRegistrations.
     */
    skip?: number
    distinct?: StudentRegistrationScalarFieldEnum | StudentRegistrationScalarFieldEnum[]
  }

  /**
   * StudentRegistration create
   */
  export type StudentRegistrationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * The data needed to create a StudentRegistration.
     */
    data: XOR<StudentRegistrationCreateInput, StudentRegistrationUncheckedCreateInput>
  }

  /**
   * StudentRegistration createMany
   */
  export type StudentRegistrationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StudentRegistrations.
     */
    data: StudentRegistrationCreateManyInput | StudentRegistrationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * StudentRegistration createManyAndReturn
   */
  export type StudentRegistrationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * The data used to create many StudentRegistrations.
     */
    data: StudentRegistrationCreateManyInput | StudentRegistrationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudentRegistration update
   */
  export type StudentRegistrationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * The data needed to update a StudentRegistration.
     */
    data: XOR<StudentRegistrationUpdateInput, StudentRegistrationUncheckedUpdateInput>
    /**
     * Choose, which StudentRegistration to update.
     */
    where: StudentRegistrationWhereUniqueInput
  }

  /**
   * StudentRegistration updateMany
   */
  export type StudentRegistrationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StudentRegistrations.
     */
    data: XOR<StudentRegistrationUpdateManyMutationInput, StudentRegistrationUncheckedUpdateManyInput>
    /**
     * Filter which StudentRegistrations to update
     */
    where?: StudentRegistrationWhereInput
    /**
     * Limit how many StudentRegistrations to update.
     */
    limit?: number
  }

  /**
   * StudentRegistration updateManyAndReturn
   */
  export type StudentRegistrationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * The data used to update StudentRegistrations.
     */
    data: XOR<StudentRegistrationUpdateManyMutationInput, StudentRegistrationUncheckedUpdateManyInput>
    /**
     * Filter which StudentRegistrations to update
     */
    where?: StudentRegistrationWhereInput
    /**
     * Limit how many StudentRegistrations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudentRegistration upsert
   */
  export type StudentRegistrationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * The filter to search for the StudentRegistration to update in case it exists.
     */
    where: StudentRegistrationWhereUniqueInput
    /**
     * In case the StudentRegistration found by the `where` argument doesn't exist, create a new StudentRegistration with this data.
     */
    create: XOR<StudentRegistrationCreateInput, StudentRegistrationUncheckedCreateInput>
    /**
     * In case the StudentRegistration was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentRegistrationUpdateInput, StudentRegistrationUncheckedUpdateInput>
  }

  /**
   * StudentRegistration delete
   */
  export type StudentRegistrationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
    /**
     * Filter which StudentRegistration to delete.
     */
    where: StudentRegistrationWhereUniqueInput
  }

  /**
   * StudentRegistration deleteMany
   */
  export type StudentRegistrationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentRegistrations to delete
     */
    where?: StudentRegistrationWhereInput
    /**
     * Limit how many StudentRegistrations to delete.
     */
    limit?: number
  }

  /**
   * StudentRegistration.bookings
   */
  export type StudentRegistration$bookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    where?: StudentSlotBookingWhereInput
    orderBy?: StudentSlotBookingOrderByWithRelationInput | StudentSlotBookingOrderByWithRelationInput[]
    cursor?: StudentSlotBookingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentSlotBookingScalarFieldEnum | StudentSlotBookingScalarFieldEnum[]
  }

  /**
   * StudentRegistration without action
   */
  export type StudentRegistrationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentRegistration
     */
    select?: StudentRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentRegistration
     */
    omit?: StudentRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentRegistrationInclude<ExtArgs> | null
  }


  /**
   * Model StudentSlotBooking
   */

  export type AggregateStudentSlotBooking = {
    _count: StudentSlotBookingCountAggregateOutputType | null
    _min: StudentSlotBookingMinAggregateOutputType | null
    _max: StudentSlotBookingMaxAggregateOutputType | null
  }

  export type StudentSlotBookingMinAggregateOutputType = {
    id: string | null
    registrationId: string | null
    slotId: string | null
    createdAt: Date | null
  }

  export type StudentSlotBookingMaxAggregateOutputType = {
    id: string | null
    registrationId: string | null
    slotId: string | null
    createdAt: Date | null
  }

  export type StudentSlotBookingCountAggregateOutputType = {
    id: number
    registrationId: number
    slotId: number
    createdAt: number
    _all: number
  }


  export type StudentSlotBookingMinAggregateInputType = {
    id?: true
    registrationId?: true
    slotId?: true
    createdAt?: true
  }

  export type StudentSlotBookingMaxAggregateInputType = {
    id?: true
    registrationId?: true
    slotId?: true
    createdAt?: true
  }

  export type StudentSlotBookingCountAggregateInputType = {
    id?: true
    registrationId?: true
    slotId?: true
    createdAt?: true
    _all?: true
  }

  export type StudentSlotBookingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentSlotBooking to aggregate.
     */
    where?: StudentSlotBookingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentSlotBookings to fetch.
     */
    orderBy?: StudentSlotBookingOrderByWithRelationInput | StudentSlotBookingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentSlotBookingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentSlotBookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentSlotBookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StudentSlotBookings
    **/
    _count?: true | StudentSlotBookingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentSlotBookingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentSlotBookingMaxAggregateInputType
  }

  export type GetStudentSlotBookingAggregateType<T extends StudentSlotBookingAggregateArgs> = {
        [P in keyof T & keyof AggregateStudentSlotBooking]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudentSlotBooking[P]>
      : GetScalarType<T[P], AggregateStudentSlotBooking[P]>
  }




  export type StudentSlotBookingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentSlotBookingWhereInput
    orderBy?: StudentSlotBookingOrderByWithAggregationInput | StudentSlotBookingOrderByWithAggregationInput[]
    by: StudentSlotBookingScalarFieldEnum[] | StudentSlotBookingScalarFieldEnum
    having?: StudentSlotBookingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentSlotBookingCountAggregateInputType | true
    _min?: StudentSlotBookingMinAggregateInputType
    _max?: StudentSlotBookingMaxAggregateInputType
  }

  export type StudentSlotBookingGroupByOutputType = {
    id: string
    registrationId: string
    slotId: string
    createdAt: Date
    _count: StudentSlotBookingCountAggregateOutputType | null
    _min: StudentSlotBookingMinAggregateOutputType | null
    _max: StudentSlotBookingMaxAggregateOutputType | null
  }

  type GetStudentSlotBookingGroupByPayload<T extends StudentSlotBookingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentSlotBookingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentSlotBookingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentSlotBookingGroupByOutputType[P]>
            : GetScalarType<T[P], StudentSlotBookingGroupByOutputType[P]>
        }
      >
    >


  export type StudentSlotBookingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrationId?: boolean
    slotId?: boolean
    createdAt?: boolean
    registration?: boolean | StudentRegistrationDefaultArgs<ExtArgs>
    slot?: boolean | CompanyTimeSlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentSlotBooking"]>

  export type StudentSlotBookingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrationId?: boolean
    slotId?: boolean
    createdAt?: boolean
    registration?: boolean | StudentRegistrationDefaultArgs<ExtArgs>
    slot?: boolean | CompanyTimeSlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentSlotBooking"]>

  export type StudentSlotBookingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registrationId?: boolean
    slotId?: boolean
    createdAt?: boolean
    registration?: boolean | StudentRegistrationDefaultArgs<ExtArgs>
    slot?: boolean | CompanyTimeSlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentSlotBooking"]>

  export type StudentSlotBookingSelectScalar = {
    id?: boolean
    registrationId?: boolean
    slotId?: boolean
    createdAt?: boolean
  }

  export type StudentSlotBookingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "registrationId" | "slotId" | "createdAt", ExtArgs["result"]["studentSlotBooking"]>
  export type StudentSlotBookingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registration?: boolean | StudentRegistrationDefaultArgs<ExtArgs>
    slot?: boolean | CompanyTimeSlotDefaultArgs<ExtArgs>
  }
  export type StudentSlotBookingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registration?: boolean | StudentRegistrationDefaultArgs<ExtArgs>
    slot?: boolean | CompanyTimeSlotDefaultArgs<ExtArgs>
  }
  export type StudentSlotBookingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registration?: boolean | StudentRegistrationDefaultArgs<ExtArgs>
    slot?: boolean | CompanyTimeSlotDefaultArgs<ExtArgs>
  }

  export type $StudentSlotBookingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StudentSlotBooking"
    objects: {
      registration: Prisma.$StudentRegistrationPayload<ExtArgs>
      slot: Prisma.$CompanyTimeSlotPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      registrationId: string
      slotId: string
      createdAt: Date
    }, ExtArgs["result"]["studentSlotBooking"]>
    composites: {}
  }

  type StudentSlotBookingGetPayload<S extends boolean | null | undefined | StudentSlotBookingDefaultArgs> = $Result.GetResult<Prisma.$StudentSlotBookingPayload, S>

  type StudentSlotBookingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StudentSlotBookingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentSlotBookingCountAggregateInputType | true
    }

  export interface StudentSlotBookingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StudentSlotBooking'], meta: { name: 'StudentSlotBooking' } }
    /**
     * Find zero or one StudentSlotBooking that matches the filter.
     * @param {StudentSlotBookingFindUniqueArgs} args - Arguments to find a StudentSlotBooking
     * @example
     * // Get one StudentSlotBooking
     * const studentSlotBooking = await prisma.studentSlotBooking.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentSlotBookingFindUniqueArgs>(args: SelectSubset<T, StudentSlotBookingFindUniqueArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one StudentSlotBooking that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudentSlotBookingFindUniqueOrThrowArgs} args - Arguments to find a StudentSlotBooking
     * @example
     * // Get one StudentSlotBooking
     * const studentSlotBooking = await prisma.studentSlotBooking.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentSlotBookingFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentSlotBookingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StudentSlotBooking that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSlotBookingFindFirstArgs} args - Arguments to find a StudentSlotBooking
     * @example
     * // Get one StudentSlotBooking
     * const studentSlotBooking = await prisma.studentSlotBooking.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentSlotBookingFindFirstArgs>(args?: SelectSubset<T, StudentSlotBookingFindFirstArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StudentSlotBooking that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSlotBookingFindFirstOrThrowArgs} args - Arguments to find a StudentSlotBooking
     * @example
     * // Get one StudentSlotBooking
     * const studentSlotBooking = await prisma.studentSlotBooking.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentSlotBookingFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentSlotBookingFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more StudentSlotBookings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSlotBookingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StudentSlotBookings
     * const studentSlotBookings = await prisma.studentSlotBooking.findMany()
     * 
     * // Get first 10 StudentSlotBookings
     * const studentSlotBookings = await prisma.studentSlotBooking.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentSlotBookingWithIdOnly = await prisma.studentSlotBooking.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudentSlotBookingFindManyArgs>(args?: SelectSubset<T, StudentSlotBookingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a StudentSlotBooking.
     * @param {StudentSlotBookingCreateArgs} args - Arguments to create a StudentSlotBooking.
     * @example
     * // Create one StudentSlotBooking
     * const StudentSlotBooking = await prisma.studentSlotBooking.create({
     *   data: {
     *     // ... data to create a StudentSlotBooking
     *   }
     * })
     * 
     */
    create<T extends StudentSlotBookingCreateArgs>(args: SelectSubset<T, StudentSlotBookingCreateArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many StudentSlotBookings.
     * @param {StudentSlotBookingCreateManyArgs} args - Arguments to create many StudentSlotBookings.
     * @example
     * // Create many StudentSlotBookings
     * const studentSlotBooking = await prisma.studentSlotBooking.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentSlotBookingCreateManyArgs>(args?: SelectSubset<T, StudentSlotBookingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StudentSlotBookings and returns the data saved in the database.
     * @param {StudentSlotBookingCreateManyAndReturnArgs} args - Arguments to create many StudentSlotBookings.
     * @example
     * // Create many StudentSlotBookings
     * const studentSlotBooking = await prisma.studentSlotBooking.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StudentSlotBookings and only return the `id`
     * const studentSlotBookingWithIdOnly = await prisma.studentSlotBooking.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentSlotBookingCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentSlotBookingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a StudentSlotBooking.
     * @param {StudentSlotBookingDeleteArgs} args - Arguments to delete one StudentSlotBooking.
     * @example
     * // Delete one StudentSlotBooking
     * const StudentSlotBooking = await prisma.studentSlotBooking.delete({
     *   where: {
     *     // ... filter to delete one StudentSlotBooking
     *   }
     * })
     * 
     */
    delete<T extends StudentSlotBookingDeleteArgs>(args: SelectSubset<T, StudentSlotBookingDeleteArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one StudentSlotBooking.
     * @param {StudentSlotBookingUpdateArgs} args - Arguments to update one StudentSlotBooking.
     * @example
     * // Update one StudentSlotBooking
     * const studentSlotBooking = await prisma.studentSlotBooking.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentSlotBookingUpdateArgs>(args: SelectSubset<T, StudentSlotBookingUpdateArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more StudentSlotBookings.
     * @param {StudentSlotBookingDeleteManyArgs} args - Arguments to filter StudentSlotBookings to delete.
     * @example
     * // Delete a few StudentSlotBookings
     * const { count } = await prisma.studentSlotBooking.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentSlotBookingDeleteManyArgs>(args?: SelectSubset<T, StudentSlotBookingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudentSlotBookings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSlotBookingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StudentSlotBookings
     * const studentSlotBooking = await prisma.studentSlotBooking.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentSlotBookingUpdateManyArgs>(args: SelectSubset<T, StudentSlotBookingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudentSlotBookings and returns the data updated in the database.
     * @param {StudentSlotBookingUpdateManyAndReturnArgs} args - Arguments to update many StudentSlotBookings.
     * @example
     * // Update many StudentSlotBookings
     * const studentSlotBooking = await prisma.studentSlotBooking.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more StudentSlotBookings and only return the `id`
     * const studentSlotBookingWithIdOnly = await prisma.studentSlotBooking.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StudentSlotBookingUpdateManyAndReturnArgs>(args: SelectSubset<T, StudentSlotBookingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one StudentSlotBooking.
     * @param {StudentSlotBookingUpsertArgs} args - Arguments to update or create a StudentSlotBooking.
     * @example
     * // Update or create a StudentSlotBooking
     * const studentSlotBooking = await prisma.studentSlotBooking.upsert({
     *   create: {
     *     // ... data to create a StudentSlotBooking
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StudentSlotBooking we want to update
     *   }
     * })
     */
    upsert<T extends StudentSlotBookingUpsertArgs>(args: SelectSubset<T, StudentSlotBookingUpsertArgs<ExtArgs>>): Prisma__StudentSlotBookingClient<$Result.GetResult<Prisma.$StudentSlotBookingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of StudentSlotBookings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSlotBookingCountArgs} args - Arguments to filter StudentSlotBookings to count.
     * @example
     * // Count the number of StudentSlotBookings
     * const count = await prisma.studentSlotBooking.count({
     *   where: {
     *     // ... the filter for the StudentSlotBookings we want to count
     *   }
     * })
    **/
    count<T extends StudentSlotBookingCountArgs>(
      args?: Subset<T, StudentSlotBookingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentSlotBookingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StudentSlotBooking.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSlotBookingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentSlotBookingAggregateArgs>(args: Subset<T, StudentSlotBookingAggregateArgs>): Prisma.PrismaPromise<GetStudentSlotBookingAggregateType<T>>

    /**
     * Group by StudentSlotBooking.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSlotBookingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentSlotBookingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentSlotBookingGroupByArgs['orderBy'] }
        : { orderBy?: StudentSlotBookingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentSlotBookingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentSlotBookingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StudentSlotBooking model
   */
  readonly fields: StudentSlotBookingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StudentSlotBooking.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentSlotBookingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    registration<T extends StudentRegistrationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentRegistrationDefaultArgs<ExtArgs>>): Prisma__StudentRegistrationClient<$Result.GetResult<Prisma.$StudentRegistrationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    slot<T extends CompanyTimeSlotDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyTimeSlotDefaultArgs<ExtArgs>>): Prisma__CompanyTimeSlotClient<$Result.GetResult<Prisma.$CompanyTimeSlotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StudentSlotBooking model
   */
  interface StudentSlotBookingFieldRefs {
    readonly id: FieldRef<"StudentSlotBooking", 'String'>
    readonly registrationId: FieldRef<"StudentSlotBooking", 'String'>
    readonly slotId: FieldRef<"StudentSlotBooking", 'String'>
    readonly createdAt: FieldRef<"StudentSlotBooking", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StudentSlotBooking findUnique
   */
  export type StudentSlotBookingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * Filter, which StudentSlotBooking to fetch.
     */
    where: StudentSlotBookingWhereUniqueInput
  }

  /**
   * StudentSlotBooking findUniqueOrThrow
   */
  export type StudentSlotBookingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * Filter, which StudentSlotBooking to fetch.
     */
    where: StudentSlotBookingWhereUniqueInput
  }

  /**
   * StudentSlotBooking findFirst
   */
  export type StudentSlotBookingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * Filter, which StudentSlotBooking to fetch.
     */
    where?: StudentSlotBookingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentSlotBookings to fetch.
     */
    orderBy?: StudentSlotBookingOrderByWithRelationInput | StudentSlotBookingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentSlotBookings.
     */
    cursor?: StudentSlotBookingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentSlotBookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentSlotBookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentSlotBookings.
     */
    distinct?: StudentSlotBookingScalarFieldEnum | StudentSlotBookingScalarFieldEnum[]
  }

  /**
   * StudentSlotBooking findFirstOrThrow
   */
  export type StudentSlotBookingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * Filter, which StudentSlotBooking to fetch.
     */
    where?: StudentSlotBookingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentSlotBookings to fetch.
     */
    orderBy?: StudentSlotBookingOrderByWithRelationInput | StudentSlotBookingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentSlotBookings.
     */
    cursor?: StudentSlotBookingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentSlotBookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentSlotBookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentSlotBookings.
     */
    distinct?: StudentSlotBookingScalarFieldEnum | StudentSlotBookingScalarFieldEnum[]
  }

  /**
   * StudentSlotBooking findMany
   */
  export type StudentSlotBookingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * Filter, which StudentSlotBookings to fetch.
     */
    where?: StudentSlotBookingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentSlotBookings to fetch.
     */
    orderBy?: StudentSlotBookingOrderByWithRelationInput | StudentSlotBookingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StudentSlotBookings.
     */
    cursor?: StudentSlotBookingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentSlotBookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentSlotBookings.
     */
    skip?: number
    distinct?: StudentSlotBookingScalarFieldEnum | StudentSlotBookingScalarFieldEnum[]
  }

  /**
   * StudentSlotBooking create
   */
  export type StudentSlotBookingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * The data needed to create a StudentSlotBooking.
     */
    data: XOR<StudentSlotBookingCreateInput, StudentSlotBookingUncheckedCreateInput>
  }

  /**
   * StudentSlotBooking createMany
   */
  export type StudentSlotBookingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StudentSlotBookings.
     */
    data: StudentSlotBookingCreateManyInput | StudentSlotBookingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * StudentSlotBooking createManyAndReturn
   */
  export type StudentSlotBookingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * The data used to create many StudentSlotBookings.
     */
    data: StudentSlotBookingCreateManyInput | StudentSlotBookingCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudentSlotBooking update
   */
  export type StudentSlotBookingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * The data needed to update a StudentSlotBooking.
     */
    data: XOR<StudentSlotBookingUpdateInput, StudentSlotBookingUncheckedUpdateInput>
    /**
     * Choose, which StudentSlotBooking to update.
     */
    where: StudentSlotBookingWhereUniqueInput
  }

  /**
   * StudentSlotBooking updateMany
   */
  export type StudentSlotBookingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StudentSlotBookings.
     */
    data: XOR<StudentSlotBookingUpdateManyMutationInput, StudentSlotBookingUncheckedUpdateManyInput>
    /**
     * Filter which StudentSlotBookings to update
     */
    where?: StudentSlotBookingWhereInput
    /**
     * Limit how many StudentSlotBookings to update.
     */
    limit?: number
  }

  /**
   * StudentSlotBooking updateManyAndReturn
   */
  export type StudentSlotBookingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * The data used to update StudentSlotBookings.
     */
    data: XOR<StudentSlotBookingUpdateManyMutationInput, StudentSlotBookingUncheckedUpdateManyInput>
    /**
     * Filter which StudentSlotBookings to update
     */
    where?: StudentSlotBookingWhereInput
    /**
     * Limit how many StudentSlotBookings to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudentSlotBooking upsert
   */
  export type StudentSlotBookingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * The filter to search for the StudentSlotBooking to update in case it exists.
     */
    where: StudentSlotBookingWhereUniqueInput
    /**
     * In case the StudentSlotBooking found by the `where` argument doesn't exist, create a new StudentSlotBooking with this data.
     */
    create: XOR<StudentSlotBookingCreateInput, StudentSlotBookingUncheckedCreateInput>
    /**
     * In case the StudentSlotBooking was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentSlotBookingUpdateInput, StudentSlotBookingUncheckedUpdateInput>
  }

  /**
   * StudentSlotBooking delete
   */
  export type StudentSlotBookingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
    /**
     * Filter which StudentSlotBooking to delete.
     */
    where: StudentSlotBookingWhereUniqueInput
  }

  /**
   * StudentSlotBooking deleteMany
   */
  export type StudentSlotBookingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentSlotBookings to delete
     */
    where?: StudentSlotBookingWhereInput
    /**
     * Limit how many StudentSlotBookings to delete.
     */
    limit?: number
  }

  /**
   * StudentSlotBooking without action
   */
  export type StudentSlotBookingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSlotBooking
     */
    select?: StudentSlotBookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudentSlotBooking
     */
    omit?: StudentSlotBookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentSlotBookingInclude<ExtArgs> | null
  }


  /**
   * Model SponsorshipHold
   */

  export type AggregateSponsorshipHold = {
    _count: SponsorshipHoldCountAggregateOutputType | null
    _avg: SponsorshipHoldAvgAggregateOutputType | null
    _sum: SponsorshipHoldSumAggregateOutputType | null
    _min: SponsorshipHoldMinAggregateOutputType | null
    _max: SponsorshipHoldMaxAggregateOutputType | null
  }

  export type SponsorshipHoldAvgAggregateOutputType = {
    tables: number | null
  }

  export type SponsorshipHoldSumAggregateOutputType = {
    tables: number | null
  }

  export type SponsorshipHoldMinAggregateOutputType = {
    id: string | null
    eventId: string | null
    companyId: string | null
    tier: $Enums.SponsorshipTier | null
    tables: number | null
    expiresAt: Date | null
    status: $Enums.HoldStatus | null
  }

  export type SponsorshipHoldMaxAggregateOutputType = {
    id: string | null
    eventId: string | null
    companyId: string | null
    tier: $Enums.SponsorshipTier | null
    tables: number | null
    expiresAt: Date | null
    status: $Enums.HoldStatus | null
  }

  export type SponsorshipHoldCountAggregateOutputType = {
    id: number
    eventId: number
    companyId: number
    tier: number
    tables: number
    expiresAt: number
    status: number
    _all: number
  }


  export type SponsorshipHoldAvgAggregateInputType = {
    tables?: true
  }

  export type SponsorshipHoldSumAggregateInputType = {
    tables?: true
  }

  export type SponsorshipHoldMinAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tier?: true
    tables?: true
    expiresAt?: true
    status?: true
  }

  export type SponsorshipHoldMaxAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tier?: true
    tables?: true
    expiresAt?: true
    status?: true
  }

  export type SponsorshipHoldCountAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tier?: true
    tables?: true
    expiresAt?: true
    status?: true
    _all?: true
  }

  export type SponsorshipHoldAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SponsorshipHold to aggregate.
     */
    where?: SponsorshipHoldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SponsorshipHolds to fetch.
     */
    orderBy?: SponsorshipHoldOrderByWithRelationInput | SponsorshipHoldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SponsorshipHoldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SponsorshipHolds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SponsorshipHolds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SponsorshipHolds
    **/
    _count?: true | SponsorshipHoldCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SponsorshipHoldAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SponsorshipHoldSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SponsorshipHoldMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SponsorshipHoldMaxAggregateInputType
  }

  export type GetSponsorshipHoldAggregateType<T extends SponsorshipHoldAggregateArgs> = {
        [P in keyof T & keyof AggregateSponsorshipHold]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSponsorshipHold[P]>
      : GetScalarType<T[P], AggregateSponsorshipHold[P]>
  }




  export type SponsorshipHoldGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SponsorshipHoldWhereInput
    orderBy?: SponsorshipHoldOrderByWithAggregationInput | SponsorshipHoldOrderByWithAggregationInput[]
    by: SponsorshipHoldScalarFieldEnum[] | SponsorshipHoldScalarFieldEnum
    having?: SponsorshipHoldScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SponsorshipHoldCountAggregateInputType | true
    _avg?: SponsorshipHoldAvgAggregateInputType
    _sum?: SponsorshipHoldSumAggregateInputType
    _min?: SponsorshipHoldMinAggregateInputType
    _max?: SponsorshipHoldMaxAggregateInputType
  }

  export type SponsorshipHoldGroupByOutputType = {
    id: string
    eventId: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date
    status: $Enums.HoldStatus
    _count: SponsorshipHoldCountAggregateOutputType | null
    _avg: SponsorshipHoldAvgAggregateOutputType | null
    _sum: SponsorshipHoldSumAggregateOutputType | null
    _min: SponsorshipHoldMinAggregateOutputType | null
    _max: SponsorshipHoldMaxAggregateOutputType | null
  }

  type GetSponsorshipHoldGroupByPayload<T extends SponsorshipHoldGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SponsorshipHoldGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SponsorshipHoldGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SponsorshipHoldGroupByOutputType[P]>
            : GetScalarType<T[P], SponsorshipHoldGroupByOutputType[P]>
        }
      >
    >


  export type SponsorshipHoldSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tier?: boolean
    tables?: boolean
    expiresAt?: boolean
    status?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sponsorshipHold"]>

  export type SponsorshipHoldSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tier?: boolean
    tables?: boolean
    expiresAt?: boolean
    status?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sponsorshipHold"]>

  export type SponsorshipHoldSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tier?: boolean
    tables?: boolean
    expiresAt?: boolean
    status?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sponsorshipHold"]>

  export type SponsorshipHoldSelectScalar = {
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tier?: boolean
    tables?: boolean
    expiresAt?: boolean
    status?: boolean
  }

  export type SponsorshipHoldOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventId" | "companyId" | "tier" | "tables" | "expiresAt" | "status", ExtArgs["result"]["sponsorshipHold"]>
  export type SponsorshipHoldInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type SponsorshipHoldIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type SponsorshipHoldIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }

  export type $SponsorshipHoldPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SponsorshipHold"
    objects: {
      event: Prisma.$EventPayload<ExtArgs>
      company: Prisma.$CompanyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      eventId: string
      companyId: string
      tier: $Enums.SponsorshipTier
      tables: number
      expiresAt: Date
      status: $Enums.HoldStatus
    }, ExtArgs["result"]["sponsorshipHold"]>
    composites: {}
  }

  type SponsorshipHoldGetPayload<S extends boolean | null | undefined | SponsorshipHoldDefaultArgs> = $Result.GetResult<Prisma.$SponsorshipHoldPayload, S>

  type SponsorshipHoldCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SponsorshipHoldFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SponsorshipHoldCountAggregateInputType | true
    }

  export interface SponsorshipHoldDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SponsorshipHold'], meta: { name: 'SponsorshipHold' } }
    /**
     * Find zero or one SponsorshipHold that matches the filter.
     * @param {SponsorshipHoldFindUniqueArgs} args - Arguments to find a SponsorshipHold
     * @example
     * // Get one SponsorshipHold
     * const sponsorshipHold = await prisma.sponsorshipHold.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SponsorshipHoldFindUniqueArgs>(args: SelectSubset<T, SponsorshipHoldFindUniqueArgs<ExtArgs>>): Prisma__SponsorshipHoldClient<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SponsorshipHold that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SponsorshipHoldFindUniqueOrThrowArgs} args - Arguments to find a SponsorshipHold
     * @example
     * // Get one SponsorshipHold
     * const sponsorshipHold = await prisma.sponsorshipHold.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SponsorshipHoldFindUniqueOrThrowArgs>(args: SelectSubset<T, SponsorshipHoldFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SponsorshipHoldClient<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SponsorshipHold that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipHoldFindFirstArgs} args - Arguments to find a SponsorshipHold
     * @example
     * // Get one SponsorshipHold
     * const sponsorshipHold = await prisma.sponsorshipHold.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SponsorshipHoldFindFirstArgs>(args?: SelectSubset<T, SponsorshipHoldFindFirstArgs<ExtArgs>>): Prisma__SponsorshipHoldClient<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SponsorshipHold that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipHoldFindFirstOrThrowArgs} args - Arguments to find a SponsorshipHold
     * @example
     * // Get one SponsorshipHold
     * const sponsorshipHold = await prisma.sponsorshipHold.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SponsorshipHoldFindFirstOrThrowArgs>(args?: SelectSubset<T, SponsorshipHoldFindFirstOrThrowArgs<ExtArgs>>): Prisma__SponsorshipHoldClient<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SponsorshipHolds that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipHoldFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SponsorshipHolds
     * const sponsorshipHolds = await prisma.sponsorshipHold.findMany()
     * 
     * // Get first 10 SponsorshipHolds
     * const sponsorshipHolds = await prisma.sponsorshipHold.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sponsorshipHoldWithIdOnly = await prisma.sponsorshipHold.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SponsorshipHoldFindManyArgs>(args?: SelectSubset<T, SponsorshipHoldFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SponsorshipHold.
     * @param {SponsorshipHoldCreateArgs} args - Arguments to create a SponsorshipHold.
     * @example
     * // Create one SponsorshipHold
     * const SponsorshipHold = await prisma.sponsorshipHold.create({
     *   data: {
     *     // ... data to create a SponsorshipHold
     *   }
     * })
     * 
     */
    create<T extends SponsorshipHoldCreateArgs>(args: SelectSubset<T, SponsorshipHoldCreateArgs<ExtArgs>>): Prisma__SponsorshipHoldClient<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SponsorshipHolds.
     * @param {SponsorshipHoldCreateManyArgs} args - Arguments to create many SponsorshipHolds.
     * @example
     * // Create many SponsorshipHolds
     * const sponsorshipHold = await prisma.sponsorshipHold.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SponsorshipHoldCreateManyArgs>(args?: SelectSubset<T, SponsorshipHoldCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SponsorshipHolds and returns the data saved in the database.
     * @param {SponsorshipHoldCreateManyAndReturnArgs} args - Arguments to create many SponsorshipHolds.
     * @example
     * // Create many SponsorshipHolds
     * const sponsorshipHold = await prisma.sponsorshipHold.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SponsorshipHolds and only return the `id`
     * const sponsorshipHoldWithIdOnly = await prisma.sponsorshipHold.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SponsorshipHoldCreateManyAndReturnArgs>(args?: SelectSubset<T, SponsorshipHoldCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SponsorshipHold.
     * @param {SponsorshipHoldDeleteArgs} args - Arguments to delete one SponsorshipHold.
     * @example
     * // Delete one SponsorshipHold
     * const SponsorshipHold = await prisma.sponsorshipHold.delete({
     *   where: {
     *     // ... filter to delete one SponsorshipHold
     *   }
     * })
     * 
     */
    delete<T extends SponsorshipHoldDeleteArgs>(args: SelectSubset<T, SponsorshipHoldDeleteArgs<ExtArgs>>): Prisma__SponsorshipHoldClient<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SponsorshipHold.
     * @param {SponsorshipHoldUpdateArgs} args - Arguments to update one SponsorshipHold.
     * @example
     * // Update one SponsorshipHold
     * const sponsorshipHold = await prisma.sponsorshipHold.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SponsorshipHoldUpdateArgs>(args: SelectSubset<T, SponsorshipHoldUpdateArgs<ExtArgs>>): Prisma__SponsorshipHoldClient<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SponsorshipHolds.
     * @param {SponsorshipHoldDeleteManyArgs} args - Arguments to filter SponsorshipHolds to delete.
     * @example
     * // Delete a few SponsorshipHolds
     * const { count } = await prisma.sponsorshipHold.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SponsorshipHoldDeleteManyArgs>(args?: SelectSubset<T, SponsorshipHoldDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SponsorshipHolds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipHoldUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SponsorshipHolds
     * const sponsorshipHold = await prisma.sponsorshipHold.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SponsorshipHoldUpdateManyArgs>(args: SelectSubset<T, SponsorshipHoldUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SponsorshipHolds and returns the data updated in the database.
     * @param {SponsorshipHoldUpdateManyAndReturnArgs} args - Arguments to update many SponsorshipHolds.
     * @example
     * // Update many SponsorshipHolds
     * const sponsorshipHold = await prisma.sponsorshipHold.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SponsorshipHolds and only return the `id`
     * const sponsorshipHoldWithIdOnly = await prisma.sponsorshipHold.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SponsorshipHoldUpdateManyAndReturnArgs>(args: SelectSubset<T, SponsorshipHoldUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SponsorshipHold.
     * @param {SponsorshipHoldUpsertArgs} args - Arguments to update or create a SponsorshipHold.
     * @example
     * // Update or create a SponsorshipHold
     * const sponsorshipHold = await prisma.sponsorshipHold.upsert({
     *   create: {
     *     // ... data to create a SponsorshipHold
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SponsorshipHold we want to update
     *   }
     * })
     */
    upsert<T extends SponsorshipHoldUpsertArgs>(args: SelectSubset<T, SponsorshipHoldUpsertArgs<ExtArgs>>): Prisma__SponsorshipHoldClient<$Result.GetResult<Prisma.$SponsorshipHoldPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SponsorshipHolds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipHoldCountArgs} args - Arguments to filter SponsorshipHolds to count.
     * @example
     * // Count the number of SponsorshipHolds
     * const count = await prisma.sponsorshipHold.count({
     *   where: {
     *     // ... the filter for the SponsorshipHolds we want to count
     *   }
     * })
    **/
    count<T extends SponsorshipHoldCountArgs>(
      args?: Subset<T, SponsorshipHoldCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SponsorshipHoldCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SponsorshipHold.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipHoldAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SponsorshipHoldAggregateArgs>(args: Subset<T, SponsorshipHoldAggregateArgs>): Prisma.PrismaPromise<GetSponsorshipHoldAggregateType<T>>

    /**
     * Group by SponsorshipHold.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipHoldGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SponsorshipHoldGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SponsorshipHoldGroupByArgs['orderBy'] }
        : { orderBy?: SponsorshipHoldGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SponsorshipHoldGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSponsorshipHoldGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SponsorshipHold model
   */
  readonly fields: SponsorshipHoldFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SponsorshipHold.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SponsorshipHoldClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    company<T extends CompanyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyDefaultArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SponsorshipHold model
   */
  interface SponsorshipHoldFieldRefs {
    readonly id: FieldRef<"SponsorshipHold", 'String'>
    readonly eventId: FieldRef<"SponsorshipHold", 'String'>
    readonly companyId: FieldRef<"SponsorshipHold", 'String'>
    readonly tier: FieldRef<"SponsorshipHold", 'SponsorshipTier'>
    readonly tables: FieldRef<"SponsorshipHold", 'Int'>
    readonly expiresAt: FieldRef<"SponsorshipHold", 'DateTime'>
    readonly status: FieldRef<"SponsorshipHold", 'HoldStatus'>
  }
    

  // Custom InputTypes
  /**
   * SponsorshipHold findUnique
   */
  export type SponsorshipHoldFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * Filter, which SponsorshipHold to fetch.
     */
    where: SponsorshipHoldWhereUniqueInput
  }

  /**
   * SponsorshipHold findUniqueOrThrow
   */
  export type SponsorshipHoldFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * Filter, which SponsorshipHold to fetch.
     */
    where: SponsorshipHoldWhereUniqueInput
  }

  /**
   * SponsorshipHold findFirst
   */
  export type SponsorshipHoldFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * Filter, which SponsorshipHold to fetch.
     */
    where?: SponsorshipHoldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SponsorshipHolds to fetch.
     */
    orderBy?: SponsorshipHoldOrderByWithRelationInput | SponsorshipHoldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SponsorshipHolds.
     */
    cursor?: SponsorshipHoldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SponsorshipHolds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SponsorshipHolds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SponsorshipHolds.
     */
    distinct?: SponsorshipHoldScalarFieldEnum | SponsorshipHoldScalarFieldEnum[]
  }

  /**
   * SponsorshipHold findFirstOrThrow
   */
  export type SponsorshipHoldFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * Filter, which SponsorshipHold to fetch.
     */
    where?: SponsorshipHoldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SponsorshipHolds to fetch.
     */
    orderBy?: SponsorshipHoldOrderByWithRelationInput | SponsorshipHoldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SponsorshipHolds.
     */
    cursor?: SponsorshipHoldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SponsorshipHolds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SponsorshipHolds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SponsorshipHolds.
     */
    distinct?: SponsorshipHoldScalarFieldEnum | SponsorshipHoldScalarFieldEnum[]
  }

  /**
   * SponsorshipHold findMany
   */
  export type SponsorshipHoldFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * Filter, which SponsorshipHolds to fetch.
     */
    where?: SponsorshipHoldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SponsorshipHolds to fetch.
     */
    orderBy?: SponsorshipHoldOrderByWithRelationInput | SponsorshipHoldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SponsorshipHolds.
     */
    cursor?: SponsorshipHoldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SponsorshipHolds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SponsorshipHolds.
     */
    skip?: number
    distinct?: SponsorshipHoldScalarFieldEnum | SponsorshipHoldScalarFieldEnum[]
  }

  /**
   * SponsorshipHold create
   */
  export type SponsorshipHoldCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * The data needed to create a SponsorshipHold.
     */
    data: XOR<SponsorshipHoldCreateInput, SponsorshipHoldUncheckedCreateInput>
  }

  /**
   * SponsorshipHold createMany
   */
  export type SponsorshipHoldCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SponsorshipHolds.
     */
    data: SponsorshipHoldCreateManyInput | SponsorshipHoldCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SponsorshipHold createManyAndReturn
   */
  export type SponsorshipHoldCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * The data used to create many SponsorshipHolds.
     */
    data: SponsorshipHoldCreateManyInput | SponsorshipHoldCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SponsorshipHold update
   */
  export type SponsorshipHoldUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * The data needed to update a SponsorshipHold.
     */
    data: XOR<SponsorshipHoldUpdateInput, SponsorshipHoldUncheckedUpdateInput>
    /**
     * Choose, which SponsorshipHold to update.
     */
    where: SponsorshipHoldWhereUniqueInput
  }

  /**
   * SponsorshipHold updateMany
   */
  export type SponsorshipHoldUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SponsorshipHolds.
     */
    data: XOR<SponsorshipHoldUpdateManyMutationInput, SponsorshipHoldUncheckedUpdateManyInput>
    /**
     * Filter which SponsorshipHolds to update
     */
    where?: SponsorshipHoldWhereInput
    /**
     * Limit how many SponsorshipHolds to update.
     */
    limit?: number
  }

  /**
   * SponsorshipHold updateManyAndReturn
   */
  export type SponsorshipHoldUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * The data used to update SponsorshipHolds.
     */
    data: XOR<SponsorshipHoldUpdateManyMutationInput, SponsorshipHoldUncheckedUpdateManyInput>
    /**
     * Filter which SponsorshipHolds to update
     */
    where?: SponsorshipHoldWhereInput
    /**
     * Limit how many SponsorshipHolds to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SponsorshipHold upsert
   */
  export type SponsorshipHoldUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * The filter to search for the SponsorshipHold to update in case it exists.
     */
    where: SponsorshipHoldWhereUniqueInput
    /**
     * In case the SponsorshipHold found by the `where` argument doesn't exist, create a new SponsorshipHold with this data.
     */
    create: XOR<SponsorshipHoldCreateInput, SponsorshipHoldUncheckedCreateInput>
    /**
     * In case the SponsorshipHold was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SponsorshipHoldUpdateInput, SponsorshipHoldUncheckedUpdateInput>
  }

  /**
   * SponsorshipHold delete
   */
  export type SponsorshipHoldDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
    /**
     * Filter which SponsorshipHold to delete.
     */
    where: SponsorshipHoldWhereUniqueInput
  }

  /**
   * SponsorshipHold deleteMany
   */
  export type SponsorshipHoldDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SponsorshipHolds to delete
     */
    where?: SponsorshipHoldWhereInput
    /**
     * Limit how many SponsorshipHolds to delete.
     */
    limit?: number
  }

  /**
   * SponsorshipHold without action
   */
  export type SponsorshipHoldDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SponsorshipHold
     */
    select?: SponsorshipHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SponsorshipHold
     */
    omit?: SponsorshipHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipHoldInclude<ExtArgs> | null
  }


  /**
   * Model Sponsorship
   */

  export type AggregateSponsorship = {
    _count: SponsorshipCountAggregateOutputType | null
    _avg: SponsorshipAvgAggregateOutputType | null
    _sum: SponsorshipSumAggregateOutputType | null
    _min: SponsorshipMinAggregateOutputType | null
    _max: SponsorshipMaxAggregateOutputType | null
  }

  export type SponsorshipAvgAggregateOutputType = {
    tables: number | null
  }

  export type SponsorshipSumAggregateOutputType = {
    tables: number | null
  }

  export type SponsorshipMinAggregateOutputType = {
    id: string | null
    eventId: string | null
    companyId: string | null
    tier: $Enums.SponsorshipTier | null
    tables: number | null
    squarePaymentId: string | null
    paidAt: Date | null
  }

  export type SponsorshipMaxAggregateOutputType = {
    id: string | null
    eventId: string | null
    companyId: string | null
    tier: $Enums.SponsorshipTier | null
    tables: number | null
    squarePaymentId: string | null
    paidAt: Date | null
  }

  export type SponsorshipCountAggregateOutputType = {
    id: number
    eventId: number
    companyId: number
    tier: number
    tables: number
    squarePaymentId: number
    paidAt: number
    _all: number
  }


  export type SponsorshipAvgAggregateInputType = {
    tables?: true
  }

  export type SponsorshipSumAggregateInputType = {
    tables?: true
  }

  export type SponsorshipMinAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tier?: true
    tables?: true
    squarePaymentId?: true
    paidAt?: true
  }

  export type SponsorshipMaxAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tier?: true
    tables?: true
    squarePaymentId?: true
    paidAt?: true
  }

  export type SponsorshipCountAggregateInputType = {
    id?: true
    eventId?: true
    companyId?: true
    tier?: true
    tables?: true
    squarePaymentId?: true
    paidAt?: true
    _all?: true
  }

  export type SponsorshipAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sponsorship to aggregate.
     */
    where?: SponsorshipWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sponsorships to fetch.
     */
    orderBy?: SponsorshipOrderByWithRelationInput | SponsorshipOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SponsorshipWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sponsorships from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sponsorships.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sponsorships
    **/
    _count?: true | SponsorshipCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SponsorshipAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SponsorshipSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SponsorshipMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SponsorshipMaxAggregateInputType
  }

  export type GetSponsorshipAggregateType<T extends SponsorshipAggregateArgs> = {
        [P in keyof T & keyof AggregateSponsorship]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSponsorship[P]>
      : GetScalarType<T[P], AggregateSponsorship[P]>
  }




  export type SponsorshipGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SponsorshipWhereInput
    orderBy?: SponsorshipOrderByWithAggregationInput | SponsorshipOrderByWithAggregationInput[]
    by: SponsorshipScalarFieldEnum[] | SponsorshipScalarFieldEnum
    having?: SponsorshipScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SponsorshipCountAggregateInputType | true
    _avg?: SponsorshipAvgAggregateInputType
    _sum?: SponsorshipSumAggregateInputType
    _min?: SponsorshipMinAggregateInputType
    _max?: SponsorshipMaxAggregateInputType
  }

  export type SponsorshipGroupByOutputType = {
    id: string
    eventId: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId: string | null
    paidAt: Date | null
    _count: SponsorshipCountAggregateOutputType | null
    _avg: SponsorshipAvgAggregateOutputType | null
    _sum: SponsorshipSumAggregateOutputType | null
    _min: SponsorshipMinAggregateOutputType | null
    _max: SponsorshipMaxAggregateOutputType | null
  }

  type GetSponsorshipGroupByPayload<T extends SponsorshipGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SponsorshipGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SponsorshipGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SponsorshipGroupByOutputType[P]>
            : GetScalarType<T[P], SponsorshipGroupByOutputType[P]>
        }
      >
    >


  export type SponsorshipSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tier?: boolean
    tables?: boolean
    squarePaymentId?: boolean
    paidAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sponsorship"]>

  export type SponsorshipSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tier?: boolean
    tables?: boolean
    squarePaymentId?: boolean
    paidAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sponsorship"]>

  export type SponsorshipSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tier?: boolean
    tables?: boolean
    squarePaymentId?: boolean
    paidAt?: boolean
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sponsorship"]>

  export type SponsorshipSelectScalar = {
    id?: boolean
    eventId?: boolean
    companyId?: boolean
    tier?: boolean
    tables?: boolean
    squarePaymentId?: boolean
    paidAt?: boolean
  }

  export type SponsorshipOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventId" | "companyId" | "tier" | "tables" | "squarePaymentId" | "paidAt", ExtArgs["result"]["sponsorship"]>
  export type SponsorshipInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type SponsorshipIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type SponsorshipIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    event?: boolean | EventDefaultArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }

  export type $SponsorshipPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Sponsorship"
    objects: {
      event: Prisma.$EventPayload<ExtArgs>
      company: Prisma.$CompanyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      eventId: string
      companyId: string
      tier: $Enums.SponsorshipTier
      tables: number
      squarePaymentId: string | null
      paidAt: Date | null
    }, ExtArgs["result"]["sponsorship"]>
    composites: {}
  }

  type SponsorshipGetPayload<S extends boolean | null | undefined | SponsorshipDefaultArgs> = $Result.GetResult<Prisma.$SponsorshipPayload, S>

  type SponsorshipCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SponsorshipFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SponsorshipCountAggregateInputType | true
    }

  export interface SponsorshipDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Sponsorship'], meta: { name: 'Sponsorship' } }
    /**
     * Find zero or one Sponsorship that matches the filter.
     * @param {SponsorshipFindUniqueArgs} args - Arguments to find a Sponsorship
     * @example
     * // Get one Sponsorship
     * const sponsorship = await prisma.sponsorship.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SponsorshipFindUniqueArgs>(args: SelectSubset<T, SponsorshipFindUniqueArgs<ExtArgs>>): Prisma__SponsorshipClient<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Sponsorship that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SponsorshipFindUniqueOrThrowArgs} args - Arguments to find a Sponsorship
     * @example
     * // Get one Sponsorship
     * const sponsorship = await prisma.sponsorship.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SponsorshipFindUniqueOrThrowArgs>(args: SelectSubset<T, SponsorshipFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SponsorshipClient<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sponsorship that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipFindFirstArgs} args - Arguments to find a Sponsorship
     * @example
     * // Get one Sponsorship
     * const sponsorship = await prisma.sponsorship.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SponsorshipFindFirstArgs>(args?: SelectSubset<T, SponsorshipFindFirstArgs<ExtArgs>>): Prisma__SponsorshipClient<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sponsorship that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipFindFirstOrThrowArgs} args - Arguments to find a Sponsorship
     * @example
     * // Get one Sponsorship
     * const sponsorship = await prisma.sponsorship.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SponsorshipFindFirstOrThrowArgs>(args?: SelectSubset<T, SponsorshipFindFirstOrThrowArgs<ExtArgs>>): Prisma__SponsorshipClient<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sponsorships that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sponsorships
     * const sponsorships = await prisma.sponsorship.findMany()
     * 
     * // Get first 10 Sponsorships
     * const sponsorships = await prisma.sponsorship.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sponsorshipWithIdOnly = await prisma.sponsorship.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SponsorshipFindManyArgs>(args?: SelectSubset<T, SponsorshipFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Sponsorship.
     * @param {SponsorshipCreateArgs} args - Arguments to create a Sponsorship.
     * @example
     * // Create one Sponsorship
     * const Sponsorship = await prisma.sponsorship.create({
     *   data: {
     *     // ... data to create a Sponsorship
     *   }
     * })
     * 
     */
    create<T extends SponsorshipCreateArgs>(args: SelectSubset<T, SponsorshipCreateArgs<ExtArgs>>): Prisma__SponsorshipClient<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sponsorships.
     * @param {SponsorshipCreateManyArgs} args - Arguments to create many Sponsorships.
     * @example
     * // Create many Sponsorships
     * const sponsorship = await prisma.sponsorship.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SponsorshipCreateManyArgs>(args?: SelectSubset<T, SponsorshipCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sponsorships and returns the data saved in the database.
     * @param {SponsorshipCreateManyAndReturnArgs} args - Arguments to create many Sponsorships.
     * @example
     * // Create many Sponsorships
     * const sponsorship = await prisma.sponsorship.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sponsorships and only return the `id`
     * const sponsorshipWithIdOnly = await prisma.sponsorship.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SponsorshipCreateManyAndReturnArgs>(args?: SelectSubset<T, SponsorshipCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Sponsorship.
     * @param {SponsorshipDeleteArgs} args - Arguments to delete one Sponsorship.
     * @example
     * // Delete one Sponsorship
     * const Sponsorship = await prisma.sponsorship.delete({
     *   where: {
     *     // ... filter to delete one Sponsorship
     *   }
     * })
     * 
     */
    delete<T extends SponsorshipDeleteArgs>(args: SelectSubset<T, SponsorshipDeleteArgs<ExtArgs>>): Prisma__SponsorshipClient<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Sponsorship.
     * @param {SponsorshipUpdateArgs} args - Arguments to update one Sponsorship.
     * @example
     * // Update one Sponsorship
     * const sponsorship = await prisma.sponsorship.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SponsorshipUpdateArgs>(args: SelectSubset<T, SponsorshipUpdateArgs<ExtArgs>>): Prisma__SponsorshipClient<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sponsorships.
     * @param {SponsorshipDeleteManyArgs} args - Arguments to filter Sponsorships to delete.
     * @example
     * // Delete a few Sponsorships
     * const { count } = await prisma.sponsorship.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SponsorshipDeleteManyArgs>(args?: SelectSubset<T, SponsorshipDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sponsorships.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sponsorships
     * const sponsorship = await prisma.sponsorship.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SponsorshipUpdateManyArgs>(args: SelectSubset<T, SponsorshipUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sponsorships and returns the data updated in the database.
     * @param {SponsorshipUpdateManyAndReturnArgs} args - Arguments to update many Sponsorships.
     * @example
     * // Update many Sponsorships
     * const sponsorship = await prisma.sponsorship.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sponsorships and only return the `id`
     * const sponsorshipWithIdOnly = await prisma.sponsorship.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SponsorshipUpdateManyAndReturnArgs>(args: SelectSubset<T, SponsorshipUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Sponsorship.
     * @param {SponsorshipUpsertArgs} args - Arguments to update or create a Sponsorship.
     * @example
     * // Update or create a Sponsorship
     * const sponsorship = await prisma.sponsorship.upsert({
     *   create: {
     *     // ... data to create a Sponsorship
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Sponsorship we want to update
     *   }
     * })
     */
    upsert<T extends SponsorshipUpsertArgs>(args: SelectSubset<T, SponsorshipUpsertArgs<ExtArgs>>): Prisma__SponsorshipClient<$Result.GetResult<Prisma.$SponsorshipPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sponsorships.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipCountArgs} args - Arguments to filter Sponsorships to count.
     * @example
     * // Count the number of Sponsorships
     * const count = await prisma.sponsorship.count({
     *   where: {
     *     // ... the filter for the Sponsorships we want to count
     *   }
     * })
    **/
    count<T extends SponsorshipCountArgs>(
      args?: Subset<T, SponsorshipCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SponsorshipCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Sponsorship.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SponsorshipAggregateArgs>(args: Subset<T, SponsorshipAggregateArgs>): Prisma.PrismaPromise<GetSponsorshipAggregateType<T>>

    /**
     * Group by Sponsorship.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SponsorshipGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SponsorshipGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SponsorshipGroupByArgs['orderBy'] }
        : { orderBy?: SponsorshipGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SponsorshipGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSponsorshipGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Sponsorship model
   */
  readonly fields: SponsorshipFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Sponsorship.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SponsorshipClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    event<T extends EventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EventDefaultArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    company<T extends CompanyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyDefaultArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Sponsorship model
   */
  interface SponsorshipFieldRefs {
    readonly id: FieldRef<"Sponsorship", 'String'>
    readonly eventId: FieldRef<"Sponsorship", 'String'>
    readonly companyId: FieldRef<"Sponsorship", 'String'>
    readonly tier: FieldRef<"Sponsorship", 'SponsorshipTier'>
    readonly tables: FieldRef<"Sponsorship", 'Int'>
    readonly squarePaymentId: FieldRef<"Sponsorship", 'String'>
    readonly paidAt: FieldRef<"Sponsorship", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Sponsorship findUnique
   */
  export type SponsorshipFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * Filter, which Sponsorship to fetch.
     */
    where: SponsorshipWhereUniqueInput
  }

  /**
   * Sponsorship findUniqueOrThrow
   */
  export type SponsorshipFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * Filter, which Sponsorship to fetch.
     */
    where: SponsorshipWhereUniqueInput
  }

  /**
   * Sponsorship findFirst
   */
  export type SponsorshipFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * Filter, which Sponsorship to fetch.
     */
    where?: SponsorshipWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sponsorships to fetch.
     */
    orderBy?: SponsorshipOrderByWithRelationInput | SponsorshipOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sponsorships.
     */
    cursor?: SponsorshipWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sponsorships from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sponsorships.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sponsorships.
     */
    distinct?: SponsorshipScalarFieldEnum | SponsorshipScalarFieldEnum[]
  }

  /**
   * Sponsorship findFirstOrThrow
   */
  export type SponsorshipFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * Filter, which Sponsorship to fetch.
     */
    where?: SponsorshipWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sponsorships to fetch.
     */
    orderBy?: SponsorshipOrderByWithRelationInput | SponsorshipOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sponsorships.
     */
    cursor?: SponsorshipWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sponsorships from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sponsorships.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sponsorships.
     */
    distinct?: SponsorshipScalarFieldEnum | SponsorshipScalarFieldEnum[]
  }

  /**
   * Sponsorship findMany
   */
  export type SponsorshipFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * Filter, which Sponsorships to fetch.
     */
    where?: SponsorshipWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sponsorships to fetch.
     */
    orderBy?: SponsorshipOrderByWithRelationInput | SponsorshipOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sponsorships.
     */
    cursor?: SponsorshipWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sponsorships from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sponsorships.
     */
    skip?: number
    distinct?: SponsorshipScalarFieldEnum | SponsorshipScalarFieldEnum[]
  }

  /**
   * Sponsorship create
   */
  export type SponsorshipCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * The data needed to create a Sponsorship.
     */
    data: XOR<SponsorshipCreateInput, SponsorshipUncheckedCreateInput>
  }

  /**
   * Sponsorship createMany
   */
  export type SponsorshipCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sponsorships.
     */
    data: SponsorshipCreateManyInput | SponsorshipCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Sponsorship createManyAndReturn
   */
  export type SponsorshipCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * The data used to create many Sponsorships.
     */
    data: SponsorshipCreateManyInput | SponsorshipCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Sponsorship update
   */
  export type SponsorshipUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * The data needed to update a Sponsorship.
     */
    data: XOR<SponsorshipUpdateInput, SponsorshipUncheckedUpdateInput>
    /**
     * Choose, which Sponsorship to update.
     */
    where: SponsorshipWhereUniqueInput
  }

  /**
   * Sponsorship updateMany
   */
  export type SponsorshipUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sponsorships.
     */
    data: XOR<SponsorshipUpdateManyMutationInput, SponsorshipUncheckedUpdateManyInput>
    /**
     * Filter which Sponsorships to update
     */
    where?: SponsorshipWhereInput
    /**
     * Limit how many Sponsorships to update.
     */
    limit?: number
  }

  /**
   * Sponsorship updateManyAndReturn
   */
  export type SponsorshipUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * The data used to update Sponsorships.
     */
    data: XOR<SponsorshipUpdateManyMutationInput, SponsorshipUncheckedUpdateManyInput>
    /**
     * Filter which Sponsorships to update
     */
    where?: SponsorshipWhereInput
    /**
     * Limit how many Sponsorships to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Sponsorship upsert
   */
  export type SponsorshipUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * The filter to search for the Sponsorship to update in case it exists.
     */
    where: SponsorshipWhereUniqueInput
    /**
     * In case the Sponsorship found by the `where` argument doesn't exist, create a new Sponsorship with this data.
     */
    create: XOR<SponsorshipCreateInput, SponsorshipUncheckedCreateInput>
    /**
     * In case the Sponsorship was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SponsorshipUpdateInput, SponsorshipUncheckedUpdateInput>
  }

  /**
   * Sponsorship delete
   */
  export type SponsorshipDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
    /**
     * Filter which Sponsorship to delete.
     */
    where: SponsorshipWhereUniqueInput
  }

  /**
   * Sponsorship deleteMany
   */
  export type SponsorshipDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sponsorships to delete
     */
    where?: SponsorshipWhereInput
    /**
     * Limit how many Sponsorships to delete.
     */
    limit?: number
  }

  /**
   * Sponsorship without action
   */
  export type SponsorshipDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sponsorship
     */
    select?: SponsorshipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sponsorship
     */
    omit?: SponsorshipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SponsorshipInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PostScalarFieldEnum: {
    id: 'id',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    createdById: 'createdById'
  };

  export type PostScalarFieldEnum = (typeof PostScalarFieldEnum)[keyof typeof PostScalarFieldEnum]


  export const AccountScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    type: 'type',
    provider: 'provider',
    providerAccountId: 'providerAccountId',
    refresh_token: 'refresh_token',
    access_token: 'access_token',
    expires_at: 'expires_at',
    token_type: 'token_type',
    scope: 'scope',
    id_token: 'id_token',
    session_state: 'session_state',
    refresh_token_expires_in: 'refresh_token_expires_in'
  };

  export type AccountScalarFieldEnum = (typeof AccountScalarFieldEnum)[keyof typeof AccountScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    sessionToken: 'sessionToken',
    userId: 'userId',
    expires: 'expires'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    emailVerified: 'emailVerified',
    image: 'image',
    passwordHash: 'passwordHash',
    role: 'role'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VerificationTokenScalarFieldEnum: {
    identifier: 'identifier',
    token: 'token',
    expires: 'expires'
  };

  export type VerificationTokenScalarFieldEnum = (typeof VerificationTokenScalarFieldEnum)[keyof typeof VerificationTokenScalarFieldEnum]


  export const StudentProfileScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    fullName: 'fullName',
    gradYear: 'gradYear',
    major: 'major'
  };

  export type StudentProfileScalarFieldEnum = (typeof StudentProfileScalarFieldEnum)[keyof typeof StudentProfileScalarFieldEnum]


  export const EmployerProfileScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    companyId: 'companyId',
    phone: 'phone',
    contactEmail: 'contactEmail',
    representative1: 'representative1',
    representative2: 'representative2',
    representative3: 'representative3',
    representative4: 'representative4',
    seekingMajors: 'seekingMajors',
    seekingFor: 'seekingFor'
  };

  export type EmployerProfileScalarFieldEnum = (typeof EmployerProfileScalarFieldEnum)[keyof typeof EmployerProfileScalarFieldEnum]


  export const CompanyScalarFieldEnum: {
    id: 'id',
    name: 'name',
    website: 'website',
    description: 'description',
    logoObjectKey: 'logoObjectKey',
    emailDomain: 'emailDomain',
    approvalStatus: 'approvalStatus'
  };

  export type CompanyScalarFieldEnum = (typeof CompanyScalarFieldEnum)[keyof typeof CompanyScalarFieldEnum]


  export const EventScalarFieldEnum: {
    id: 'id',
    name: 'name',
    startsAt: 'startsAt',
    endsAt: 'endsAt',
    totalTables: 'totalTables',
    studentRegistrationOpensAt: 'studentRegistrationOpensAt',
    studentRegistrationClosesAt: 'studentRegistrationClosesAt',
    studentRegistrationMode: 'studentRegistrationMode',
    employerRegistrationOpensAt: 'employerRegistrationOpensAt',
    employerRegistrationClosesAt: 'employerRegistrationClosesAt',
    employerRegistrationMode: 'employerRegistrationMode',
    slotWindowStartMinutes: 'slotWindowStartMinutes',
    slotWindowEndMinutes: 'slotWindowEndMinutes',
    slotIntervalMinutes: 'slotIntervalMinutes',
    silverPriceCents: 'silverPriceCents',
    goldPriceCents: 'goldPriceCents',
    platinumPriceCents: 'platinumPriceCents',
    silverTables: 'silverTables',
    goldTables: 'goldTables',
    platinumTables: 'platinumTables'
  };

  export type EventScalarFieldEnum = (typeof EventScalarFieldEnum)[keyof typeof EventScalarFieldEnum]


  export const CompanyTimeSlotScalarFieldEnum: {
    id: 'id',
    eventId: 'eventId',
    companyId: 'companyId',
    tableNumber: 'tableNumber',
    label: 'label',
    startsAt: 'startsAt',
    endsAt: 'endsAt',
    slotKind: 'slotKind',
    adminBlockReason: 'adminBlockReason'
  };

  export type CompanyTimeSlotScalarFieldEnum = (typeof CompanyTimeSlotScalarFieldEnum)[keyof typeof CompanyTimeSlotScalarFieldEnum]


  export const StudentRegistrationScalarFieldEnum: {
    id: 'id',
    eventId: 'eventId',
    studentId: 'studentId',
    resumeObjectKey: 'resumeObjectKey',
    resumeFileName: 'resumeFileName',
    createdAt: 'createdAt'
  };

  export type StudentRegistrationScalarFieldEnum = (typeof StudentRegistrationScalarFieldEnum)[keyof typeof StudentRegistrationScalarFieldEnum]


  export const StudentSlotBookingScalarFieldEnum: {
    id: 'id',
    registrationId: 'registrationId',
    slotId: 'slotId',
    createdAt: 'createdAt'
  };

  export type StudentSlotBookingScalarFieldEnum = (typeof StudentSlotBookingScalarFieldEnum)[keyof typeof StudentSlotBookingScalarFieldEnum]


  export const SponsorshipHoldScalarFieldEnum: {
    id: 'id',
    eventId: 'eventId',
    companyId: 'companyId',
    tier: 'tier',
    tables: 'tables',
    expiresAt: 'expiresAt',
    status: 'status'
  };

  export type SponsorshipHoldScalarFieldEnum = (typeof SponsorshipHoldScalarFieldEnum)[keyof typeof SponsorshipHoldScalarFieldEnum]


  export const SponsorshipScalarFieldEnum: {
    id: 'id',
    eventId: 'eventId',
    companyId: 'companyId',
    tier: 'tier',
    tables: 'tables',
    squarePaymentId: 'squarePaymentId',
    paidAt: 'paidAt'
  };

  export type SponsorshipScalarFieldEnum = (typeof SponsorshipScalarFieldEnum)[keyof typeof SponsorshipScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'EmployerApprovalStatus'
   */
  export type EnumEmployerApprovalStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmployerApprovalStatus'>
    


  /**
   * Reference to a field of type 'EmployerApprovalStatus[]'
   */
  export type ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmployerApprovalStatus[]'>
    


  /**
   * Reference to a field of type 'StudentRegistrationMode'
   */
  export type EnumStudentRegistrationModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StudentRegistrationMode'>
    


  /**
   * Reference to a field of type 'StudentRegistrationMode[]'
   */
  export type ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StudentRegistrationMode[]'>
    


  /**
   * Reference to a field of type 'CompanySlotKind'
   */
  export type EnumCompanySlotKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CompanySlotKind'>
    


  /**
   * Reference to a field of type 'CompanySlotKind[]'
   */
  export type ListEnumCompanySlotKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CompanySlotKind[]'>
    


  /**
   * Reference to a field of type 'SponsorshipTier'
   */
  export type EnumSponsorshipTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SponsorshipTier'>
    


  /**
   * Reference to a field of type 'SponsorshipTier[]'
   */
  export type ListEnumSponsorshipTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SponsorshipTier[]'>
    


  /**
   * Reference to a field of type 'HoldStatus'
   */
  export type EnumHoldStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HoldStatus'>
    


  /**
   * Reference to a field of type 'HoldStatus[]'
   */
  export type ListEnumHoldStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HoldStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type PostWhereInput = {
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    id?: IntFilter<"Post"> | number
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type PostOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
    createdBy?: UserOrderByWithRelationInput
  }

  export type PostWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type PostOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
    _count?: PostCountOrderByAggregateInput
    _avg?: PostAvgOrderByAggregateInput
    _max?: PostMaxOrderByAggregateInput
    _min?: PostMinOrderByAggregateInput
    _sum?: PostSumOrderByAggregateInput
  }

  export type PostScalarWhereWithAggregatesInput = {
    AND?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    OR?: PostScalarWhereWithAggregatesInput[]
    NOT?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Post"> | number
    name?: StringWithAggregatesFilter<"Post"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    createdById?: StringWithAggregatesFilter<"Post"> | string
  }

  export type AccountWhereInput = {
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    id?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type AccountOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrderInput | SortOrder
    access_token?: SortOrderInput | SortOrder
    expires_at?: SortOrderInput | SortOrder
    token_type?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    id_token?: SortOrderInput | SortOrder
    session_state?: SortOrderInput | SortOrder
    refresh_token_expires_in?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type AccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    provider_providerAccountId?: AccountProviderProviderAccountIdCompoundUniqueInput
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "provider_providerAccountId">

  export type AccountOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrderInput | SortOrder
    access_token?: SortOrderInput | SortOrder
    expires_at?: SortOrderInput | SortOrder
    token_type?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    id_token?: SortOrderInput | SortOrder
    session_state?: SortOrderInput | SortOrder
    refresh_token_expires_in?: SortOrderInput | SortOrder
    _count?: AccountCountOrderByAggregateInput
    _avg?: AccountAvgOrderByAggregateInput
    _max?: AccountMaxOrderByAggregateInput
    _min?: AccountMinOrderByAggregateInput
    _sum?: AccountSumOrderByAggregateInput
  }

  export type AccountScalarWhereWithAggregatesInput = {
    AND?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    OR?: AccountScalarWhereWithAggregatesInput[]
    NOT?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Account"> | string
    userId?: StringWithAggregatesFilter<"Account"> | string
    type?: StringWithAggregatesFilter<"Account"> | string
    provider?: StringWithAggregatesFilter<"Account"> | string
    providerAccountId?: StringWithAggregatesFilter<"Account"> | string
    refresh_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    access_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    expires_at?: IntNullableWithAggregatesFilter<"Account"> | number | null
    token_type?: StringNullableWithAggregatesFilter<"Account"> | string | null
    scope?: StringNullableWithAggregatesFilter<"Account"> | string | null
    id_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    session_state?: StringNullableWithAggregatesFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableWithAggregatesFilter<"Account"> | number | null
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    sessionToken?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sessionToken?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "sessionToken">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    sessionToken?: StringWithAggregatesFilter<"Session"> | string
    userId?: StringWithAggregatesFilter<"Session"> | string
    expires?: DateTimeWithAggregatesFilter<"Session"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    email?: StringNullableFilter<"User"> | string | null
    emailVerified?: DateTimeNullableFilter<"User"> | Date | string | null
    image?: StringNullableFilter<"User"> | string | null
    passwordHash?: StringNullableFilter<"User"> | string | null
    role?: EnumRoleFilter<"User"> | $Enums.Role
    accounts?: AccountListRelationFilter
    sessions?: SessionListRelationFilter
    student?: XOR<StudentProfileNullableScalarRelationFilter, StudentProfileWhereInput> | null
    employer?: XOR<EmployerProfileNullableScalarRelationFilter, EmployerProfileWhereInput> | null
    posts?: PostListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    passwordHash?: SortOrderInput | SortOrder
    role?: SortOrder
    accounts?: AccountOrderByRelationAggregateInput
    sessions?: SessionOrderByRelationAggregateInput
    student?: StudentProfileOrderByWithRelationInput
    employer?: EmployerProfileOrderByWithRelationInput
    posts?: PostOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringNullableFilter<"User"> | string | null
    emailVerified?: DateTimeNullableFilter<"User"> | Date | string | null
    image?: StringNullableFilter<"User"> | string | null
    passwordHash?: StringNullableFilter<"User"> | string | null
    role?: EnumRoleFilter<"User"> | $Enums.Role
    accounts?: AccountListRelationFilter
    sessions?: SessionListRelationFilter
    student?: XOR<StudentProfileNullableScalarRelationFilter, StudentProfileWhereInput> | null
    employer?: XOR<EmployerProfileNullableScalarRelationFilter, EmployerProfileWhereInput> | null
    posts?: PostListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    passwordHash?: SortOrderInput | SortOrder
    role?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringNullableWithAggregatesFilter<"User"> | string | null
    emailVerified?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    image?: StringNullableWithAggregatesFilter<"User"> | string | null
    passwordHash?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
  }

  export type VerificationTokenWhereInput = {
    AND?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    OR?: VerificationTokenWhereInput[]
    NOT?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    identifier?: StringFilter<"VerificationToken"> | string
    token?: StringFilter<"VerificationToken"> | string
    expires?: DateTimeFilter<"VerificationToken"> | Date | string
  }

  export type VerificationTokenOrderByWithRelationInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenWhereUniqueInput = Prisma.AtLeast<{
    token?: string
    identifier_token?: VerificationTokenIdentifierTokenCompoundUniqueInput
    AND?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    OR?: VerificationTokenWhereInput[]
    NOT?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    identifier?: StringFilter<"VerificationToken"> | string
    expires?: DateTimeFilter<"VerificationToken"> | Date | string
  }, "token" | "identifier_token">

  export type VerificationTokenOrderByWithAggregationInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
    _count?: VerificationTokenCountOrderByAggregateInput
    _max?: VerificationTokenMaxOrderByAggregateInput
    _min?: VerificationTokenMinOrderByAggregateInput
  }

  export type VerificationTokenScalarWhereWithAggregatesInput = {
    AND?: VerificationTokenScalarWhereWithAggregatesInput | VerificationTokenScalarWhereWithAggregatesInput[]
    OR?: VerificationTokenScalarWhereWithAggregatesInput[]
    NOT?: VerificationTokenScalarWhereWithAggregatesInput | VerificationTokenScalarWhereWithAggregatesInput[]
    identifier?: StringWithAggregatesFilter<"VerificationToken"> | string
    token?: StringWithAggregatesFilter<"VerificationToken"> | string
    expires?: DateTimeWithAggregatesFilter<"VerificationToken"> | Date | string
  }

  export type StudentProfileWhereInput = {
    AND?: StudentProfileWhereInput | StudentProfileWhereInput[]
    OR?: StudentProfileWhereInput[]
    NOT?: StudentProfileWhereInput | StudentProfileWhereInput[]
    id?: StringFilter<"StudentProfile"> | string
    userId?: StringFilter<"StudentProfile"> | string
    fullName?: StringFilter<"StudentProfile"> | string
    gradYear?: IntNullableFilter<"StudentProfile"> | number | null
    major?: StringNullableFilter<"StudentProfile"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    registrations?: StudentRegistrationListRelationFilter
  }

  export type StudentProfileOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    fullName?: SortOrder
    gradYear?: SortOrderInput | SortOrder
    major?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
    registrations?: StudentRegistrationOrderByRelationAggregateInput
  }

  export type StudentProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId?: string
    AND?: StudentProfileWhereInput | StudentProfileWhereInput[]
    OR?: StudentProfileWhereInput[]
    NOT?: StudentProfileWhereInput | StudentProfileWhereInput[]
    fullName?: StringFilter<"StudentProfile"> | string
    gradYear?: IntNullableFilter<"StudentProfile"> | number | null
    major?: StringNullableFilter<"StudentProfile"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    registrations?: StudentRegistrationListRelationFilter
  }, "id" | "userId">

  export type StudentProfileOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    fullName?: SortOrder
    gradYear?: SortOrderInput | SortOrder
    major?: SortOrderInput | SortOrder
    _count?: StudentProfileCountOrderByAggregateInput
    _avg?: StudentProfileAvgOrderByAggregateInput
    _max?: StudentProfileMaxOrderByAggregateInput
    _min?: StudentProfileMinOrderByAggregateInput
    _sum?: StudentProfileSumOrderByAggregateInput
  }

  export type StudentProfileScalarWhereWithAggregatesInput = {
    AND?: StudentProfileScalarWhereWithAggregatesInput | StudentProfileScalarWhereWithAggregatesInput[]
    OR?: StudentProfileScalarWhereWithAggregatesInput[]
    NOT?: StudentProfileScalarWhereWithAggregatesInput | StudentProfileScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"StudentProfile"> | string
    userId?: StringWithAggregatesFilter<"StudentProfile"> | string
    fullName?: StringWithAggregatesFilter<"StudentProfile"> | string
    gradYear?: IntNullableWithAggregatesFilter<"StudentProfile"> | number | null
    major?: StringNullableWithAggregatesFilter<"StudentProfile"> | string | null
  }

  export type EmployerProfileWhereInput = {
    AND?: EmployerProfileWhereInput | EmployerProfileWhereInput[]
    OR?: EmployerProfileWhereInput[]
    NOT?: EmployerProfileWhereInput | EmployerProfileWhereInput[]
    id?: StringFilter<"EmployerProfile"> | string
    userId?: StringFilter<"EmployerProfile"> | string
    companyId?: StringFilter<"EmployerProfile"> | string
    phone?: StringNullableFilter<"EmployerProfile"> | string | null
    contactEmail?: StringNullableFilter<"EmployerProfile"> | string | null
    representative1?: StringFilter<"EmployerProfile"> | string
    representative2?: StringNullableFilter<"EmployerProfile"> | string | null
    representative3?: StringNullableFilter<"EmployerProfile"> | string | null
    representative4?: StringNullableFilter<"EmployerProfile"> | string | null
    seekingMajors?: StringNullableListFilter<"EmployerProfile">
    seekingFor?: StringNullableListFilter<"EmployerProfile">
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }

  export type EmployerProfileOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    phone?: SortOrderInput | SortOrder
    contactEmail?: SortOrderInput | SortOrder
    representative1?: SortOrder
    representative2?: SortOrderInput | SortOrder
    representative3?: SortOrderInput | SortOrder
    representative4?: SortOrderInput | SortOrder
    seekingMajors?: SortOrder
    seekingFor?: SortOrder
    user?: UserOrderByWithRelationInput
    company?: CompanyOrderByWithRelationInput
  }

  export type EmployerProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId?: string
    companyId?: string
    AND?: EmployerProfileWhereInput | EmployerProfileWhereInput[]
    OR?: EmployerProfileWhereInput[]
    NOT?: EmployerProfileWhereInput | EmployerProfileWhereInput[]
    phone?: StringNullableFilter<"EmployerProfile"> | string | null
    contactEmail?: StringNullableFilter<"EmployerProfile"> | string | null
    representative1?: StringFilter<"EmployerProfile"> | string
    representative2?: StringNullableFilter<"EmployerProfile"> | string | null
    representative3?: StringNullableFilter<"EmployerProfile"> | string | null
    representative4?: StringNullableFilter<"EmployerProfile"> | string | null
    seekingMajors?: StringNullableListFilter<"EmployerProfile">
    seekingFor?: StringNullableListFilter<"EmployerProfile">
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }, "id" | "userId" | "companyId">

  export type EmployerProfileOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    phone?: SortOrderInput | SortOrder
    contactEmail?: SortOrderInput | SortOrder
    representative1?: SortOrder
    representative2?: SortOrderInput | SortOrder
    representative3?: SortOrderInput | SortOrder
    representative4?: SortOrderInput | SortOrder
    seekingMajors?: SortOrder
    seekingFor?: SortOrder
    _count?: EmployerProfileCountOrderByAggregateInput
    _max?: EmployerProfileMaxOrderByAggregateInput
    _min?: EmployerProfileMinOrderByAggregateInput
  }

  export type EmployerProfileScalarWhereWithAggregatesInput = {
    AND?: EmployerProfileScalarWhereWithAggregatesInput | EmployerProfileScalarWhereWithAggregatesInput[]
    OR?: EmployerProfileScalarWhereWithAggregatesInput[]
    NOT?: EmployerProfileScalarWhereWithAggregatesInput | EmployerProfileScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"EmployerProfile"> | string
    userId?: StringWithAggregatesFilter<"EmployerProfile"> | string
    companyId?: StringWithAggregatesFilter<"EmployerProfile"> | string
    phone?: StringNullableWithAggregatesFilter<"EmployerProfile"> | string | null
    contactEmail?: StringNullableWithAggregatesFilter<"EmployerProfile"> | string | null
    representative1?: StringWithAggregatesFilter<"EmployerProfile"> | string
    representative2?: StringNullableWithAggregatesFilter<"EmployerProfile"> | string | null
    representative3?: StringNullableWithAggregatesFilter<"EmployerProfile"> | string | null
    representative4?: StringNullableWithAggregatesFilter<"EmployerProfile"> | string | null
    seekingMajors?: StringNullableListFilter<"EmployerProfile">
    seekingFor?: StringNullableListFilter<"EmployerProfile">
  }

  export type CompanyWhereInput = {
    AND?: CompanyWhereInput | CompanyWhereInput[]
    OR?: CompanyWhereInput[]
    NOT?: CompanyWhereInput | CompanyWhereInput[]
    id?: StringFilter<"Company"> | string
    name?: StringFilter<"Company"> | string
    website?: StringNullableFilter<"Company"> | string | null
    description?: StringNullableFilter<"Company"> | string | null
    logoObjectKey?: StringNullableFilter<"Company"> | string | null
    emailDomain?: StringNullableFilter<"Company"> | string | null
    approvalStatus?: EnumEmployerApprovalStatusFilter<"Company"> | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileListRelationFilter
    timeSlots?: CompanyTimeSlotListRelationFilter
    holds?: SponsorshipHoldListRelationFilter
    sponsorships?: SponsorshipListRelationFilter
  }

  export type CompanyOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    website?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    logoObjectKey?: SortOrderInput | SortOrder
    emailDomain?: SortOrderInput | SortOrder
    approvalStatus?: SortOrder
    employers?: EmployerProfileOrderByRelationAggregateInput
    timeSlots?: CompanyTimeSlotOrderByRelationAggregateInput
    holds?: SponsorshipHoldOrderByRelationAggregateInput
    sponsorships?: SponsorshipOrderByRelationAggregateInput
  }

  export type CompanyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    emailDomain?: string
    AND?: CompanyWhereInput | CompanyWhereInput[]
    OR?: CompanyWhereInput[]
    NOT?: CompanyWhereInput | CompanyWhereInput[]
    name?: StringFilter<"Company"> | string
    website?: StringNullableFilter<"Company"> | string | null
    description?: StringNullableFilter<"Company"> | string | null
    logoObjectKey?: StringNullableFilter<"Company"> | string | null
    approvalStatus?: EnumEmployerApprovalStatusFilter<"Company"> | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileListRelationFilter
    timeSlots?: CompanyTimeSlotListRelationFilter
    holds?: SponsorshipHoldListRelationFilter
    sponsorships?: SponsorshipListRelationFilter
  }, "id" | "emailDomain">

  export type CompanyOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    website?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    logoObjectKey?: SortOrderInput | SortOrder
    emailDomain?: SortOrderInput | SortOrder
    approvalStatus?: SortOrder
    _count?: CompanyCountOrderByAggregateInput
    _max?: CompanyMaxOrderByAggregateInput
    _min?: CompanyMinOrderByAggregateInput
  }

  export type CompanyScalarWhereWithAggregatesInput = {
    AND?: CompanyScalarWhereWithAggregatesInput | CompanyScalarWhereWithAggregatesInput[]
    OR?: CompanyScalarWhereWithAggregatesInput[]
    NOT?: CompanyScalarWhereWithAggregatesInput | CompanyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Company"> | string
    name?: StringWithAggregatesFilter<"Company"> | string
    website?: StringNullableWithAggregatesFilter<"Company"> | string | null
    description?: StringNullableWithAggregatesFilter<"Company"> | string | null
    logoObjectKey?: StringNullableWithAggregatesFilter<"Company"> | string | null
    emailDomain?: StringNullableWithAggregatesFilter<"Company"> | string | null
    approvalStatus?: EnumEmployerApprovalStatusWithAggregatesFilter<"Company"> | $Enums.EmployerApprovalStatus
  }

  export type EventWhereInput = {
    AND?: EventWhereInput | EventWhereInput[]
    OR?: EventWhereInput[]
    NOT?: EventWhereInput | EventWhereInput[]
    id?: StringFilter<"Event"> | string
    name?: StringFilter<"Event"> | string
    startsAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    endsAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    totalTables?: IntFilter<"Event"> | number
    studentRegistrationOpensAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    studentRegistrationClosesAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFilter<"Event"> | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    employerRegistrationClosesAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFilter<"Event"> | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFilter<"Event"> | number
    slotWindowEndMinutes?: IntFilter<"Event"> | number
    slotIntervalMinutes?: IntFilter<"Event"> | number
    silverPriceCents?: IntFilter<"Event"> | number
    goldPriceCents?: IntFilter<"Event"> | number
    platinumPriceCents?: IntFilter<"Event"> | number
    silverTables?: IntFilter<"Event"> | number
    goldTables?: IntFilter<"Event"> | number
    platinumTables?: IntFilter<"Event"> | number
    timeSlots?: CompanyTimeSlotListRelationFilter
    registrations?: StudentRegistrationListRelationFilter
    holds?: SponsorshipHoldListRelationFilter
    sponsorships?: SponsorshipListRelationFilter
  }

  export type EventOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    startsAt?: SortOrderInput | SortOrder
    endsAt?: SortOrderInput | SortOrder
    totalTables?: SortOrder
    studentRegistrationOpensAt?: SortOrderInput | SortOrder
    studentRegistrationClosesAt?: SortOrderInput | SortOrder
    studentRegistrationMode?: SortOrder
    employerRegistrationOpensAt?: SortOrderInput | SortOrder
    employerRegistrationClosesAt?: SortOrderInput | SortOrder
    employerRegistrationMode?: SortOrder
    slotWindowStartMinutes?: SortOrder
    slotWindowEndMinutes?: SortOrder
    slotIntervalMinutes?: SortOrder
    silverPriceCents?: SortOrder
    goldPriceCents?: SortOrder
    platinumPriceCents?: SortOrder
    silverTables?: SortOrder
    goldTables?: SortOrder
    platinumTables?: SortOrder
    timeSlots?: CompanyTimeSlotOrderByRelationAggregateInput
    registrations?: StudentRegistrationOrderByRelationAggregateInput
    holds?: SponsorshipHoldOrderByRelationAggregateInput
    sponsorships?: SponsorshipOrderByRelationAggregateInput
  }

  export type EventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EventWhereInput | EventWhereInput[]
    OR?: EventWhereInput[]
    NOT?: EventWhereInput | EventWhereInput[]
    name?: StringFilter<"Event"> | string
    startsAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    endsAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    totalTables?: IntFilter<"Event"> | number
    studentRegistrationOpensAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    studentRegistrationClosesAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFilter<"Event"> | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    employerRegistrationClosesAt?: DateTimeNullableFilter<"Event"> | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFilter<"Event"> | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFilter<"Event"> | number
    slotWindowEndMinutes?: IntFilter<"Event"> | number
    slotIntervalMinutes?: IntFilter<"Event"> | number
    silverPriceCents?: IntFilter<"Event"> | number
    goldPriceCents?: IntFilter<"Event"> | number
    platinumPriceCents?: IntFilter<"Event"> | number
    silverTables?: IntFilter<"Event"> | number
    goldTables?: IntFilter<"Event"> | number
    platinumTables?: IntFilter<"Event"> | number
    timeSlots?: CompanyTimeSlotListRelationFilter
    registrations?: StudentRegistrationListRelationFilter
    holds?: SponsorshipHoldListRelationFilter
    sponsorships?: SponsorshipListRelationFilter
  }, "id">

  export type EventOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    startsAt?: SortOrderInput | SortOrder
    endsAt?: SortOrderInput | SortOrder
    totalTables?: SortOrder
    studentRegistrationOpensAt?: SortOrderInput | SortOrder
    studentRegistrationClosesAt?: SortOrderInput | SortOrder
    studentRegistrationMode?: SortOrder
    employerRegistrationOpensAt?: SortOrderInput | SortOrder
    employerRegistrationClosesAt?: SortOrderInput | SortOrder
    employerRegistrationMode?: SortOrder
    slotWindowStartMinutes?: SortOrder
    slotWindowEndMinutes?: SortOrder
    slotIntervalMinutes?: SortOrder
    silverPriceCents?: SortOrder
    goldPriceCents?: SortOrder
    platinumPriceCents?: SortOrder
    silverTables?: SortOrder
    goldTables?: SortOrder
    platinumTables?: SortOrder
    _count?: EventCountOrderByAggregateInput
    _avg?: EventAvgOrderByAggregateInput
    _max?: EventMaxOrderByAggregateInput
    _min?: EventMinOrderByAggregateInput
    _sum?: EventSumOrderByAggregateInput
  }

  export type EventScalarWhereWithAggregatesInput = {
    AND?: EventScalarWhereWithAggregatesInput | EventScalarWhereWithAggregatesInput[]
    OR?: EventScalarWhereWithAggregatesInput[]
    NOT?: EventScalarWhereWithAggregatesInput | EventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Event"> | string
    name?: StringWithAggregatesFilter<"Event"> | string
    startsAt?: DateTimeNullableWithAggregatesFilter<"Event"> | Date | string | null
    endsAt?: DateTimeNullableWithAggregatesFilter<"Event"> | Date | string | null
    totalTables?: IntWithAggregatesFilter<"Event"> | number
    studentRegistrationOpensAt?: DateTimeNullableWithAggregatesFilter<"Event"> | Date | string | null
    studentRegistrationClosesAt?: DateTimeNullableWithAggregatesFilter<"Event"> | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeWithAggregatesFilter<"Event"> | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: DateTimeNullableWithAggregatesFilter<"Event"> | Date | string | null
    employerRegistrationClosesAt?: DateTimeNullableWithAggregatesFilter<"Event"> | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeWithAggregatesFilter<"Event"> | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntWithAggregatesFilter<"Event"> | number
    slotWindowEndMinutes?: IntWithAggregatesFilter<"Event"> | number
    slotIntervalMinutes?: IntWithAggregatesFilter<"Event"> | number
    silverPriceCents?: IntWithAggregatesFilter<"Event"> | number
    goldPriceCents?: IntWithAggregatesFilter<"Event"> | number
    platinumPriceCents?: IntWithAggregatesFilter<"Event"> | number
    silverTables?: IntWithAggregatesFilter<"Event"> | number
    goldTables?: IntWithAggregatesFilter<"Event"> | number
    platinumTables?: IntWithAggregatesFilter<"Event"> | number
  }

  export type CompanyTimeSlotWhereInput = {
    AND?: CompanyTimeSlotWhereInput | CompanyTimeSlotWhereInput[]
    OR?: CompanyTimeSlotWhereInput[]
    NOT?: CompanyTimeSlotWhereInput | CompanyTimeSlotWhereInput[]
    id?: StringFilter<"CompanyTimeSlot"> | string
    eventId?: StringFilter<"CompanyTimeSlot"> | string
    companyId?: StringFilter<"CompanyTimeSlot"> | string
    tableNumber?: IntFilter<"CompanyTimeSlot"> | number
    label?: StringFilter<"CompanyTimeSlot"> | string
    startsAt?: DateTimeFilter<"CompanyTimeSlot"> | Date | string
    endsAt?: DateTimeFilter<"CompanyTimeSlot"> | Date | string
    slotKind?: EnumCompanySlotKindFilter<"CompanyTimeSlot"> | $Enums.CompanySlotKind
    adminBlockReason?: StringNullableFilter<"CompanyTimeSlot"> | string | null
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
    booking?: XOR<StudentSlotBookingNullableScalarRelationFilter, StudentSlotBookingWhereInput> | null
  }

  export type CompanyTimeSlotOrderByWithRelationInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tableNumber?: SortOrder
    label?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    slotKind?: SortOrder
    adminBlockReason?: SortOrderInput | SortOrder
    event?: EventOrderByWithRelationInput
    company?: CompanyOrderByWithRelationInput
    booking?: StudentSlotBookingOrderByWithRelationInput
  }

  export type CompanyTimeSlotWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    eventId_companyId_tableNumber_startsAt?: CompanyTimeSlotEventIdCompanyIdTableNumberStartsAtCompoundUniqueInput
    AND?: CompanyTimeSlotWhereInput | CompanyTimeSlotWhereInput[]
    OR?: CompanyTimeSlotWhereInput[]
    NOT?: CompanyTimeSlotWhereInput | CompanyTimeSlotWhereInput[]
    eventId?: StringFilter<"CompanyTimeSlot"> | string
    companyId?: StringFilter<"CompanyTimeSlot"> | string
    tableNumber?: IntFilter<"CompanyTimeSlot"> | number
    label?: StringFilter<"CompanyTimeSlot"> | string
    startsAt?: DateTimeFilter<"CompanyTimeSlot"> | Date | string
    endsAt?: DateTimeFilter<"CompanyTimeSlot"> | Date | string
    slotKind?: EnumCompanySlotKindFilter<"CompanyTimeSlot"> | $Enums.CompanySlotKind
    adminBlockReason?: StringNullableFilter<"CompanyTimeSlot"> | string | null
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
    booking?: XOR<StudentSlotBookingNullableScalarRelationFilter, StudentSlotBookingWhereInput> | null
  }, "id" | "eventId_companyId_tableNumber_startsAt">

  export type CompanyTimeSlotOrderByWithAggregationInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tableNumber?: SortOrder
    label?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    slotKind?: SortOrder
    adminBlockReason?: SortOrderInput | SortOrder
    _count?: CompanyTimeSlotCountOrderByAggregateInput
    _avg?: CompanyTimeSlotAvgOrderByAggregateInput
    _max?: CompanyTimeSlotMaxOrderByAggregateInput
    _min?: CompanyTimeSlotMinOrderByAggregateInput
    _sum?: CompanyTimeSlotSumOrderByAggregateInput
  }

  export type CompanyTimeSlotScalarWhereWithAggregatesInput = {
    AND?: CompanyTimeSlotScalarWhereWithAggregatesInput | CompanyTimeSlotScalarWhereWithAggregatesInput[]
    OR?: CompanyTimeSlotScalarWhereWithAggregatesInput[]
    NOT?: CompanyTimeSlotScalarWhereWithAggregatesInput | CompanyTimeSlotScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CompanyTimeSlot"> | string
    eventId?: StringWithAggregatesFilter<"CompanyTimeSlot"> | string
    companyId?: StringWithAggregatesFilter<"CompanyTimeSlot"> | string
    tableNumber?: IntWithAggregatesFilter<"CompanyTimeSlot"> | number
    label?: StringWithAggregatesFilter<"CompanyTimeSlot"> | string
    startsAt?: DateTimeWithAggregatesFilter<"CompanyTimeSlot"> | Date | string
    endsAt?: DateTimeWithAggregatesFilter<"CompanyTimeSlot"> | Date | string
    slotKind?: EnumCompanySlotKindWithAggregatesFilter<"CompanyTimeSlot"> | $Enums.CompanySlotKind
    adminBlockReason?: StringNullableWithAggregatesFilter<"CompanyTimeSlot"> | string | null
  }

  export type StudentRegistrationWhereInput = {
    AND?: StudentRegistrationWhereInput | StudentRegistrationWhereInput[]
    OR?: StudentRegistrationWhereInput[]
    NOT?: StudentRegistrationWhereInput | StudentRegistrationWhereInput[]
    id?: StringFilter<"StudentRegistration"> | string
    eventId?: StringFilter<"StudentRegistration"> | string
    studentId?: StringFilter<"StudentRegistration"> | string
    resumeObjectKey?: StringNullableFilter<"StudentRegistration"> | string | null
    resumeFileName?: StringNullableFilter<"StudentRegistration"> | string | null
    createdAt?: DateTimeFilter<"StudentRegistration"> | Date | string
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    student?: XOR<StudentProfileScalarRelationFilter, StudentProfileWhereInput>
    bookings?: StudentSlotBookingListRelationFilter
  }

  export type StudentRegistrationOrderByWithRelationInput = {
    id?: SortOrder
    eventId?: SortOrder
    studentId?: SortOrder
    resumeObjectKey?: SortOrderInput | SortOrder
    resumeFileName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    event?: EventOrderByWithRelationInput
    student?: StudentProfileOrderByWithRelationInput
    bookings?: StudentSlotBookingOrderByRelationAggregateInput
  }

  export type StudentRegistrationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    eventId_studentId?: StudentRegistrationEventIdStudentIdCompoundUniqueInput
    AND?: StudentRegistrationWhereInput | StudentRegistrationWhereInput[]
    OR?: StudentRegistrationWhereInput[]
    NOT?: StudentRegistrationWhereInput | StudentRegistrationWhereInput[]
    eventId?: StringFilter<"StudentRegistration"> | string
    studentId?: StringFilter<"StudentRegistration"> | string
    resumeObjectKey?: StringNullableFilter<"StudentRegistration"> | string | null
    resumeFileName?: StringNullableFilter<"StudentRegistration"> | string | null
    createdAt?: DateTimeFilter<"StudentRegistration"> | Date | string
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    student?: XOR<StudentProfileScalarRelationFilter, StudentProfileWhereInput>
    bookings?: StudentSlotBookingListRelationFilter
  }, "id" | "eventId_studentId">

  export type StudentRegistrationOrderByWithAggregationInput = {
    id?: SortOrder
    eventId?: SortOrder
    studentId?: SortOrder
    resumeObjectKey?: SortOrderInput | SortOrder
    resumeFileName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: StudentRegistrationCountOrderByAggregateInput
    _max?: StudentRegistrationMaxOrderByAggregateInput
    _min?: StudentRegistrationMinOrderByAggregateInput
  }

  export type StudentRegistrationScalarWhereWithAggregatesInput = {
    AND?: StudentRegistrationScalarWhereWithAggregatesInput | StudentRegistrationScalarWhereWithAggregatesInput[]
    OR?: StudentRegistrationScalarWhereWithAggregatesInput[]
    NOT?: StudentRegistrationScalarWhereWithAggregatesInput | StudentRegistrationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"StudentRegistration"> | string
    eventId?: StringWithAggregatesFilter<"StudentRegistration"> | string
    studentId?: StringWithAggregatesFilter<"StudentRegistration"> | string
    resumeObjectKey?: StringNullableWithAggregatesFilter<"StudentRegistration"> | string | null
    resumeFileName?: StringNullableWithAggregatesFilter<"StudentRegistration"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"StudentRegistration"> | Date | string
  }

  export type StudentSlotBookingWhereInput = {
    AND?: StudentSlotBookingWhereInput | StudentSlotBookingWhereInput[]
    OR?: StudentSlotBookingWhereInput[]
    NOT?: StudentSlotBookingWhereInput | StudentSlotBookingWhereInput[]
    id?: StringFilter<"StudentSlotBooking"> | string
    registrationId?: StringFilter<"StudentSlotBooking"> | string
    slotId?: StringFilter<"StudentSlotBooking"> | string
    createdAt?: DateTimeFilter<"StudentSlotBooking"> | Date | string
    registration?: XOR<StudentRegistrationScalarRelationFilter, StudentRegistrationWhereInput>
    slot?: XOR<CompanyTimeSlotScalarRelationFilter, CompanyTimeSlotWhereInput>
  }

  export type StudentSlotBookingOrderByWithRelationInput = {
    id?: SortOrder
    registrationId?: SortOrder
    slotId?: SortOrder
    createdAt?: SortOrder
    registration?: StudentRegistrationOrderByWithRelationInput
    slot?: CompanyTimeSlotOrderByWithRelationInput
  }

  export type StudentSlotBookingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slotId?: string
    AND?: StudentSlotBookingWhereInput | StudentSlotBookingWhereInput[]
    OR?: StudentSlotBookingWhereInput[]
    NOT?: StudentSlotBookingWhereInput | StudentSlotBookingWhereInput[]
    registrationId?: StringFilter<"StudentSlotBooking"> | string
    createdAt?: DateTimeFilter<"StudentSlotBooking"> | Date | string
    registration?: XOR<StudentRegistrationScalarRelationFilter, StudentRegistrationWhereInput>
    slot?: XOR<CompanyTimeSlotScalarRelationFilter, CompanyTimeSlotWhereInput>
  }, "id" | "slotId">

  export type StudentSlotBookingOrderByWithAggregationInput = {
    id?: SortOrder
    registrationId?: SortOrder
    slotId?: SortOrder
    createdAt?: SortOrder
    _count?: StudentSlotBookingCountOrderByAggregateInput
    _max?: StudentSlotBookingMaxOrderByAggregateInput
    _min?: StudentSlotBookingMinOrderByAggregateInput
  }

  export type StudentSlotBookingScalarWhereWithAggregatesInput = {
    AND?: StudentSlotBookingScalarWhereWithAggregatesInput | StudentSlotBookingScalarWhereWithAggregatesInput[]
    OR?: StudentSlotBookingScalarWhereWithAggregatesInput[]
    NOT?: StudentSlotBookingScalarWhereWithAggregatesInput | StudentSlotBookingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"StudentSlotBooking"> | string
    registrationId?: StringWithAggregatesFilter<"StudentSlotBooking"> | string
    slotId?: StringWithAggregatesFilter<"StudentSlotBooking"> | string
    createdAt?: DateTimeWithAggregatesFilter<"StudentSlotBooking"> | Date | string
  }

  export type SponsorshipHoldWhereInput = {
    AND?: SponsorshipHoldWhereInput | SponsorshipHoldWhereInput[]
    OR?: SponsorshipHoldWhereInput[]
    NOT?: SponsorshipHoldWhereInput | SponsorshipHoldWhereInput[]
    id?: StringFilter<"SponsorshipHold"> | string
    eventId?: StringFilter<"SponsorshipHold"> | string
    companyId?: StringFilter<"SponsorshipHold"> | string
    tier?: EnumSponsorshipTierFilter<"SponsorshipHold"> | $Enums.SponsorshipTier
    tables?: IntFilter<"SponsorshipHold"> | number
    expiresAt?: DateTimeFilter<"SponsorshipHold"> | Date | string
    status?: EnumHoldStatusFilter<"SponsorshipHold"> | $Enums.HoldStatus
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }

  export type SponsorshipHoldOrderByWithRelationInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
    event?: EventOrderByWithRelationInput
    company?: CompanyOrderByWithRelationInput
  }

  export type SponsorshipHoldWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SponsorshipHoldWhereInput | SponsorshipHoldWhereInput[]
    OR?: SponsorshipHoldWhereInput[]
    NOT?: SponsorshipHoldWhereInput | SponsorshipHoldWhereInput[]
    eventId?: StringFilter<"SponsorshipHold"> | string
    companyId?: StringFilter<"SponsorshipHold"> | string
    tier?: EnumSponsorshipTierFilter<"SponsorshipHold"> | $Enums.SponsorshipTier
    tables?: IntFilter<"SponsorshipHold"> | number
    expiresAt?: DateTimeFilter<"SponsorshipHold"> | Date | string
    status?: EnumHoldStatusFilter<"SponsorshipHold"> | $Enums.HoldStatus
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }, "id">

  export type SponsorshipHoldOrderByWithAggregationInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
    _count?: SponsorshipHoldCountOrderByAggregateInput
    _avg?: SponsorshipHoldAvgOrderByAggregateInput
    _max?: SponsorshipHoldMaxOrderByAggregateInput
    _min?: SponsorshipHoldMinOrderByAggregateInput
    _sum?: SponsorshipHoldSumOrderByAggregateInput
  }

  export type SponsorshipHoldScalarWhereWithAggregatesInput = {
    AND?: SponsorshipHoldScalarWhereWithAggregatesInput | SponsorshipHoldScalarWhereWithAggregatesInput[]
    OR?: SponsorshipHoldScalarWhereWithAggregatesInput[]
    NOT?: SponsorshipHoldScalarWhereWithAggregatesInput | SponsorshipHoldScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SponsorshipHold"> | string
    eventId?: StringWithAggregatesFilter<"SponsorshipHold"> | string
    companyId?: StringWithAggregatesFilter<"SponsorshipHold"> | string
    tier?: EnumSponsorshipTierWithAggregatesFilter<"SponsorshipHold"> | $Enums.SponsorshipTier
    tables?: IntWithAggregatesFilter<"SponsorshipHold"> | number
    expiresAt?: DateTimeWithAggregatesFilter<"SponsorshipHold"> | Date | string
    status?: EnumHoldStatusWithAggregatesFilter<"SponsorshipHold"> | $Enums.HoldStatus
  }

  export type SponsorshipWhereInput = {
    AND?: SponsorshipWhereInput | SponsorshipWhereInput[]
    OR?: SponsorshipWhereInput[]
    NOT?: SponsorshipWhereInput | SponsorshipWhereInput[]
    id?: StringFilter<"Sponsorship"> | string
    eventId?: StringFilter<"Sponsorship"> | string
    companyId?: StringFilter<"Sponsorship"> | string
    tier?: EnumSponsorshipTierFilter<"Sponsorship"> | $Enums.SponsorshipTier
    tables?: IntFilter<"Sponsorship"> | number
    squarePaymentId?: StringNullableFilter<"Sponsorship"> | string | null
    paidAt?: DateTimeNullableFilter<"Sponsorship"> | Date | string | null
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }

  export type SponsorshipOrderByWithRelationInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    squarePaymentId?: SortOrderInput | SortOrder
    paidAt?: SortOrderInput | SortOrder
    event?: EventOrderByWithRelationInput
    company?: CompanyOrderByWithRelationInput
  }

  export type SponsorshipWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    eventId_companyId?: SponsorshipEventIdCompanyIdCompoundUniqueInput
    AND?: SponsorshipWhereInput | SponsorshipWhereInput[]
    OR?: SponsorshipWhereInput[]
    NOT?: SponsorshipWhereInput | SponsorshipWhereInput[]
    eventId?: StringFilter<"Sponsorship"> | string
    companyId?: StringFilter<"Sponsorship"> | string
    tier?: EnumSponsorshipTierFilter<"Sponsorship"> | $Enums.SponsorshipTier
    tables?: IntFilter<"Sponsorship"> | number
    squarePaymentId?: StringNullableFilter<"Sponsorship"> | string | null
    paidAt?: DateTimeNullableFilter<"Sponsorship"> | Date | string | null
    event?: XOR<EventScalarRelationFilter, EventWhereInput>
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }, "id" | "eventId_companyId">

  export type SponsorshipOrderByWithAggregationInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    squarePaymentId?: SortOrderInput | SortOrder
    paidAt?: SortOrderInput | SortOrder
    _count?: SponsorshipCountOrderByAggregateInput
    _avg?: SponsorshipAvgOrderByAggregateInput
    _max?: SponsorshipMaxOrderByAggregateInput
    _min?: SponsorshipMinOrderByAggregateInput
    _sum?: SponsorshipSumOrderByAggregateInput
  }

  export type SponsorshipScalarWhereWithAggregatesInput = {
    AND?: SponsorshipScalarWhereWithAggregatesInput | SponsorshipScalarWhereWithAggregatesInput[]
    OR?: SponsorshipScalarWhereWithAggregatesInput[]
    NOT?: SponsorshipScalarWhereWithAggregatesInput | SponsorshipScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Sponsorship"> | string
    eventId?: StringWithAggregatesFilter<"Sponsorship"> | string
    companyId?: StringWithAggregatesFilter<"Sponsorship"> | string
    tier?: EnumSponsorshipTierWithAggregatesFilter<"Sponsorship"> | $Enums.SponsorshipTier
    tables?: IntWithAggregatesFilter<"Sponsorship"> | number
    squarePaymentId?: StringNullableWithAggregatesFilter<"Sponsorship"> | string | null
    paidAt?: DateTimeNullableWithAggregatesFilter<"Sponsorship"> | Date | string | null
  }

  export type PostCreateInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy: UserCreateNestedOneWithoutPostsInput
  }

  export type PostUncheckedCreateInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type PostUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneRequiredWithoutPostsNestedInput
  }

  export type PostUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type PostCreateManyInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type PostUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type AccountCreateInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
    user: UserCreateNestedOneWithoutAccountsInput
  }

  export type AccountUncheckedCreateInput = {
    id?: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
    user?: UserUpdateOneRequiredWithoutAccountsNestedInput
  }

  export type AccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountCreateManyInput = {
    id?: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SessionCreateInput = {
    id?: string
    sessionToken: string
    expires: Date | string
    user: UserCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateInput = {
    id?: string
    sessionToken: string
    userId: string
    expires: Date | string
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateManyInput = {
    id?: string
    sessionToken: string
    userId: string
    expires: Date | string
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    student?: StudentProfileCreateNestedOneWithoutUserInput
    employer?: EmployerProfileCreateNestedOneWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    student?: StudentProfileUncheckedCreateNestedOneWithoutUserInput
    employer?: EmployerProfileUncheckedCreateNestedOneWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    student?: StudentProfileUpdateOneWithoutUserNestedInput
    employer?: EmployerProfileUpdateOneWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    student?: StudentProfileUncheckedUpdateOneWithoutUserNestedInput
    employer?: EmployerProfileUncheckedUpdateOneWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
  }

  export type VerificationTokenCreateInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUncheckedCreateInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUpdateInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenUncheckedUpdateInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenCreateManyInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUpdateManyMutationInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenUncheckedUpdateManyInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentProfileCreateInput = {
    id?: string
    fullName: string
    gradYear?: number | null
    major?: string | null
    user: UserCreateNestedOneWithoutStudentInput
    registrations?: StudentRegistrationCreateNestedManyWithoutStudentInput
  }

  export type StudentProfileUncheckedCreateInput = {
    id?: string
    userId: string
    fullName: string
    gradYear?: number | null
    major?: string | null
    registrations?: StudentRegistrationUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentProfileUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    gradYear?: NullableIntFieldUpdateOperationsInput | number | null
    major?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutStudentNestedInput
    registrations?: StudentRegistrationUpdateManyWithoutStudentNestedInput
  }

  export type StudentProfileUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    gradYear?: NullableIntFieldUpdateOperationsInput | number | null
    major?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: StudentRegistrationUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentProfileCreateManyInput = {
    id?: string
    userId: string
    fullName: string
    gradYear?: number | null
    major?: string | null
  }

  export type StudentProfileUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    gradYear?: NullableIntFieldUpdateOperationsInput | number | null
    major?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StudentProfileUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    gradYear?: NullableIntFieldUpdateOperationsInput | number | null
    major?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type EmployerProfileCreateInput = {
    id?: string
    phone?: string | null
    contactEmail?: string | null
    representative1: string
    representative2?: string | null
    representative3?: string | null
    representative4?: string | null
    seekingMajors?: EmployerProfileCreateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileCreateseekingForInput | string[]
    user: UserCreateNestedOneWithoutEmployerInput
    company: CompanyCreateNestedOneWithoutEmployersInput
  }

  export type EmployerProfileUncheckedCreateInput = {
    id?: string
    userId: string
    companyId: string
    phone?: string | null
    contactEmail?: string | null
    representative1: string
    representative2?: string | null
    representative3?: string | null
    representative4?: string | null
    seekingMajors?: EmployerProfileCreateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileCreateseekingForInput | string[]
  }

  export type EmployerProfileUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
    user?: UserUpdateOneRequiredWithoutEmployerNestedInput
    company?: CompanyUpdateOneRequiredWithoutEmployersNestedInput
  }

  export type EmployerProfileUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
  }

  export type EmployerProfileCreateManyInput = {
    id?: string
    userId: string
    companyId: string
    phone?: string | null
    contactEmail?: string | null
    representative1: string
    representative2?: string | null
    representative3?: string | null
    representative4?: string | null
    seekingMajors?: EmployerProfileCreateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileCreateseekingForInput | string[]
  }

  export type EmployerProfileUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
  }

  export type EmployerProfileUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
  }

  export type CompanyCreateInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    employers?: EmployerProfileCreateNestedManyWithoutCompanyInput
    timeSlots?: CompanyTimeSlotCreateNestedManyWithoutCompanyInput
    holds?: SponsorshipHoldCreateNestedManyWithoutCompanyInput
    sponsorships?: SponsorshipCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUncheckedCreateNestedManyWithoutCompanyInput
    timeSlots?: CompanyTimeSlotUncheckedCreateNestedManyWithoutCompanyInput
    holds?: SponsorshipHoldUncheckedCreateNestedManyWithoutCompanyInput
    sponsorships?: SponsorshipUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUpdateManyWithoutCompanyNestedInput
    timeSlots?: CompanyTimeSlotUpdateManyWithoutCompanyNestedInput
    holds?: SponsorshipHoldUpdateManyWithoutCompanyNestedInput
    sponsorships?: SponsorshipUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUncheckedUpdateManyWithoutCompanyNestedInput
    timeSlots?: CompanyTimeSlotUncheckedUpdateManyWithoutCompanyNestedInput
    holds?: SponsorshipHoldUncheckedUpdateManyWithoutCompanyNestedInput
    sponsorships?: SponsorshipUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyCreateManyInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
  }

  export type CompanyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
  }

  export type CompanyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
  }

  export type EventCreateInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    timeSlots?: CompanyTimeSlotCreateNestedManyWithoutEventInput
    registrations?: StudentRegistrationCreateNestedManyWithoutEventInput
    holds?: SponsorshipHoldCreateNestedManyWithoutEventInput
    sponsorships?: SponsorshipCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    timeSlots?: CompanyTimeSlotUncheckedCreateNestedManyWithoutEventInput
    registrations?: StudentRegistrationUncheckedCreateNestedManyWithoutEventInput
    holds?: SponsorshipHoldUncheckedCreateNestedManyWithoutEventInput
    sponsorships?: SponsorshipUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    timeSlots?: CompanyTimeSlotUpdateManyWithoutEventNestedInput
    registrations?: StudentRegistrationUpdateManyWithoutEventNestedInput
    holds?: SponsorshipHoldUpdateManyWithoutEventNestedInput
    sponsorships?: SponsorshipUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    timeSlots?: CompanyTimeSlotUncheckedUpdateManyWithoutEventNestedInput
    registrations?: StudentRegistrationUncheckedUpdateManyWithoutEventNestedInput
    holds?: SponsorshipHoldUncheckedUpdateManyWithoutEventNestedInput
    sponsorships?: SponsorshipUncheckedUpdateManyWithoutEventNestedInput
  }

  export type EventCreateManyInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
  }

  export type EventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
  }

  export type EventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
  }

  export type CompanyTimeSlotCreateInput = {
    id?: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
    event: EventCreateNestedOneWithoutTimeSlotsInput
    company: CompanyCreateNestedOneWithoutTimeSlotsInput
    booking?: StudentSlotBookingCreateNestedOneWithoutSlotInput
  }

  export type CompanyTimeSlotUncheckedCreateInput = {
    id?: string
    eventId: string
    companyId: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
    booking?: StudentSlotBookingUncheckedCreateNestedOneWithoutSlotInput
  }

  export type CompanyTimeSlotUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
    event?: EventUpdateOneRequiredWithoutTimeSlotsNestedInput
    company?: CompanyUpdateOneRequiredWithoutTimeSlotsNestedInput
    booking?: StudentSlotBookingUpdateOneWithoutSlotNestedInput
  }

  export type CompanyTimeSlotUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
    booking?: StudentSlotBookingUncheckedUpdateOneWithoutSlotNestedInput
  }

  export type CompanyTimeSlotCreateManyInput = {
    id?: string
    eventId: string
    companyId: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
  }

  export type CompanyTimeSlotUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CompanyTimeSlotUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StudentRegistrationCreateInput = {
    id?: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
    event: EventCreateNestedOneWithoutRegistrationsInput
    student: StudentProfileCreateNestedOneWithoutRegistrationsInput
    bookings?: StudentSlotBookingCreateNestedManyWithoutRegistrationInput
  }

  export type StudentRegistrationUncheckedCreateInput = {
    id?: string
    eventId: string
    studentId: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
    bookings?: StudentSlotBookingUncheckedCreateNestedManyWithoutRegistrationInput
  }

  export type StudentRegistrationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRegistrationsNestedInput
    student?: StudentProfileUpdateOneRequiredWithoutRegistrationsNestedInput
    bookings?: StudentSlotBookingUpdateManyWithoutRegistrationNestedInput
  }

  export type StudentRegistrationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bookings?: StudentSlotBookingUncheckedUpdateManyWithoutRegistrationNestedInput
  }

  export type StudentRegistrationCreateManyInput = {
    id?: string
    eventId: string
    studentId: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
  }

  export type StudentRegistrationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentRegistrationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentSlotBookingCreateInput = {
    id?: string
    createdAt?: Date | string
    registration: StudentRegistrationCreateNestedOneWithoutBookingsInput
    slot: CompanyTimeSlotCreateNestedOneWithoutBookingInput
  }

  export type StudentSlotBookingUncheckedCreateInput = {
    id?: string
    registrationId: string
    slotId: string
    createdAt?: Date | string
  }

  export type StudentSlotBookingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registration?: StudentRegistrationUpdateOneRequiredWithoutBookingsNestedInput
    slot?: CompanyTimeSlotUpdateOneRequiredWithoutBookingNestedInput
  }

  export type StudentSlotBookingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrationId?: StringFieldUpdateOperationsInput | string
    slotId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentSlotBookingCreateManyInput = {
    id?: string
    registrationId: string
    slotId: string
    createdAt?: Date | string
  }

  export type StudentSlotBookingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentSlotBookingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrationId?: StringFieldUpdateOperationsInput | string
    slotId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SponsorshipHoldCreateInput = {
    id?: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
    event: EventCreateNestedOneWithoutHoldsInput
    company: CompanyCreateNestedOneWithoutHoldsInput
  }

  export type SponsorshipHoldUncheckedCreateInput = {
    id?: string
    eventId: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
  }

  export type SponsorshipHoldUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
    event?: EventUpdateOneRequiredWithoutHoldsNestedInput
    company?: CompanyUpdateOneRequiredWithoutHoldsNestedInput
  }

  export type SponsorshipHoldUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
  }

  export type SponsorshipHoldCreateManyInput = {
    id?: string
    eventId: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
  }

  export type SponsorshipHoldUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
  }

  export type SponsorshipHoldUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
  }

  export type SponsorshipCreateInput = {
    id?: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
    event: EventCreateNestedOneWithoutSponsorshipsInput
    company: CompanyCreateNestedOneWithoutSponsorshipsInput
  }

  export type SponsorshipUncheckedCreateInput = {
    id?: string
    eventId: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
  }

  export type SponsorshipUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    event?: EventUpdateOneRequiredWithoutSponsorshipsNestedInput
    company?: CompanyUpdateOneRequiredWithoutSponsorshipsNestedInput
  }

  export type SponsorshipUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SponsorshipCreateManyInput = {
    id?: string
    eventId: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
  }

  export type SponsorshipUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SponsorshipUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type PostCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PostMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type AccountProviderProviderAccountIdCompoundUniqueInput = {
    provider: string
    providerAccountId: string
  }

  export type AccountCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountAvgOrderByAggregateInput = {
    expires_at?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountSumOrderByAggregateInput = {
    expires_at?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type AccountListRelationFilter = {
    every?: AccountWhereInput
    some?: AccountWhereInput
    none?: AccountWhereInput
  }

  export type SessionListRelationFilter = {
    every?: SessionWhereInput
    some?: SessionWhereInput
    none?: SessionWhereInput
  }

  export type StudentProfileNullableScalarRelationFilter = {
    is?: StudentProfileWhereInput | null
    isNot?: StudentProfileWhereInput | null
  }

  export type EmployerProfileNullableScalarRelationFilter = {
    is?: EmployerProfileWhereInput | null
    isNot?: EmployerProfileWhereInput | null
  }

  export type PostListRelationFilter = {
    every?: PostWhereInput
    some?: PostWhereInput
    none?: PostWhereInput
  }

  export type AccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PostOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type VerificationTokenIdentifierTokenCompoundUniqueInput = {
    identifier: string
    token: string
  }

  export type VerificationTokenCountOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenMaxOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenMinOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type StudentRegistrationListRelationFilter = {
    every?: StudentRegistrationWhereInput
    some?: StudentRegistrationWhereInput
    none?: StudentRegistrationWhereInput
  }

  export type StudentRegistrationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StudentProfileCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    fullName?: SortOrder
    gradYear?: SortOrder
    major?: SortOrder
  }

  export type StudentProfileAvgOrderByAggregateInput = {
    gradYear?: SortOrder
  }

  export type StudentProfileMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    fullName?: SortOrder
    gradYear?: SortOrder
    major?: SortOrder
  }

  export type StudentProfileMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    fullName?: SortOrder
    gradYear?: SortOrder
    major?: SortOrder
  }

  export type StudentProfileSumOrderByAggregateInput = {
    gradYear?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type CompanyScalarRelationFilter = {
    is?: CompanyWhereInput
    isNot?: CompanyWhereInput
  }

  export type EmployerProfileCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    phone?: SortOrder
    contactEmail?: SortOrder
    representative1?: SortOrder
    representative2?: SortOrder
    representative3?: SortOrder
    representative4?: SortOrder
    seekingMajors?: SortOrder
    seekingFor?: SortOrder
  }

  export type EmployerProfileMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    phone?: SortOrder
    contactEmail?: SortOrder
    representative1?: SortOrder
    representative2?: SortOrder
    representative3?: SortOrder
    representative4?: SortOrder
  }

  export type EmployerProfileMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    phone?: SortOrder
    contactEmail?: SortOrder
    representative1?: SortOrder
    representative2?: SortOrder
    representative3?: SortOrder
    representative4?: SortOrder
  }

  export type EnumEmployerApprovalStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EmployerApprovalStatus | EnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EmployerApprovalStatus[] | ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmployerApprovalStatus[] | ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEmployerApprovalStatusFilter<$PrismaModel> | $Enums.EmployerApprovalStatus
  }

  export type EmployerProfileListRelationFilter = {
    every?: EmployerProfileWhereInput
    some?: EmployerProfileWhereInput
    none?: EmployerProfileWhereInput
  }

  export type CompanyTimeSlotListRelationFilter = {
    every?: CompanyTimeSlotWhereInput
    some?: CompanyTimeSlotWhereInput
    none?: CompanyTimeSlotWhereInput
  }

  export type SponsorshipHoldListRelationFilter = {
    every?: SponsorshipHoldWhereInput
    some?: SponsorshipHoldWhereInput
    none?: SponsorshipHoldWhereInput
  }

  export type SponsorshipListRelationFilter = {
    every?: SponsorshipWhereInput
    some?: SponsorshipWhereInput
    none?: SponsorshipWhereInput
  }

  export type EmployerProfileOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CompanyTimeSlotOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SponsorshipHoldOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SponsorshipOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CompanyCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    website?: SortOrder
    description?: SortOrder
    logoObjectKey?: SortOrder
    emailDomain?: SortOrder
    approvalStatus?: SortOrder
  }

  export type CompanyMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    website?: SortOrder
    description?: SortOrder
    logoObjectKey?: SortOrder
    emailDomain?: SortOrder
    approvalStatus?: SortOrder
  }

  export type CompanyMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    website?: SortOrder
    description?: SortOrder
    logoObjectKey?: SortOrder
    emailDomain?: SortOrder
    approvalStatus?: SortOrder
  }

  export type EnumEmployerApprovalStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmployerApprovalStatus | EnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EmployerApprovalStatus[] | ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmployerApprovalStatus[] | ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEmployerApprovalStatusWithAggregatesFilter<$PrismaModel> | $Enums.EmployerApprovalStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmployerApprovalStatusFilter<$PrismaModel>
    _max?: NestedEnumEmployerApprovalStatusFilter<$PrismaModel>
  }

  export type EnumStudentRegistrationModeFilter<$PrismaModel = never> = {
    equals?: $Enums.StudentRegistrationMode | EnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    in?: $Enums.StudentRegistrationMode[] | ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    notIn?: $Enums.StudentRegistrationMode[] | ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    not?: NestedEnumStudentRegistrationModeFilter<$PrismaModel> | $Enums.StudentRegistrationMode
  }

  export type EventCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    totalTables?: SortOrder
    studentRegistrationOpensAt?: SortOrder
    studentRegistrationClosesAt?: SortOrder
    studentRegistrationMode?: SortOrder
    employerRegistrationOpensAt?: SortOrder
    employerRegistrationClosesAt?: SortOrder
    employerRegistrationMode?: SortOrder
    slotWindowStartMinutes?: SortOrder
    slotWindowEndMinutes?: SortOrder
    slotIntervalMinutes?: SortOrder
    silverPriceCents?: SortOrder
    goldPriceCents?: SortOrder
    platinumPriceCents?: SortOrder
    silverTables?: SortOrder
    goldTables?: SortOrder
    platinumTables?: SortOrder
  }

  export type EventAvgOrderByAggregateInput = {
    totalTables?: SortOrder
    slotWindowStartMinutes?: SortOrder
    slotWindowEndMinutes?: SortOrder
    slotIntervalMinutes?: SortOrder
    silverPriceCents?: SortOrder
    goldPriceCents?: SortOrder
    platinumPriceCents?: SortOrder
    silverTables?: SortOrder
    goldTables?: SortOrder
    platinumTables?: SortOrder
  }

  export type EventMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    totalTables?: SortOrder
    studentRegistrationOpensAt?: SortOrder
    studentRegistrationClosesAt?: SortOrder
    studentRegistrationMode?: SortOrder
    employerRegistrationOpensAt?: SortOrder
    employerRegistrationClosesAt?: SortOrder
    employerRegistrationMode?: SortOrder
    slotWindowStartMinutes?: SortOrder
    slotWindowEndMinutes?: SortOrder
    slotIntervalMinutes?: SortOrder
    silverPriceCents?: SortOrder
    goldPriceCents?: SortOrder
    platinumPriceCents?: SortOrder
    silverTables?: SortOrder
    goldTables?: SortOrder
    platinumTables?: SortOrder
  }

  export type EventMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    totalTables?: SortOrder
    studentRegistrationOpensAt?: SortOrder
    studentRegistrationClosesAt?: SortOrder
    studentRegistrationMode?: SortOrder
    employerRegistrationOpensAt?: SortOrder
    employerRegistrationClosesAt?: SortOrder
    employerRegistrationMode?: SortOrder
    slotWindowStartMinutes?: SortOrder
    slotWindowEndMinutes?: SortOrder
    slotIntervalMinutes?: SortOrder
    silverPriceCents?: SortOrder
    goldPriceCents?: SortOrder
    platinumPriceCents?: SortOrder
    silverTables?: SortOrder
    goldTables?: SortOrder
    platinumTables?: SortOrder
  }

  export type EventSumOrderByAggregateInput = {
    totalTables?: SortOrder
    slotWindowStartMinutes?: SortOrder
    slotWindowEndMinutes?: SortOrder
    slotIntervalMinutes?: SortOrder
    silverPriceCents?: SortOrder
    goldPriceCents?: SortOrder
    platinumPriceCents?: SortOrder
    silverTables?: SortOrder
    goldTables?: SortOrder
    platinumTables?: SortOrder
  }

  export type EnumStudentRegistrationModeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StudentRegistrationMode | EnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    in?: $Enums.StudentRegistrationMode[] | ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    notIn?: $Enums.StudentRegistrationMode[] | ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    not?: NestedEnumStudentRegistrationModeWithAggregatesFilter<$PrismaModel> | $Enums.StudentRegistrationMode
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStudentRegistrationModeFilter<$PrismaModel>
    _max?: NestedEnumStudentRegistrationModeFilter<$PrismaModel>
  }

  export type EnumCompanySlotKindFilter<$PrismaModel = never> = {
    equals?: $Enums.CompanySlotKind | EnumCompanySlotKindFieldRefInput<$PrismaModel>
    in?: $Enums.CompanySlotKind[] | ListEnumCompanySlotKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.CompanySlotKind[] | ListEnumCompanySlotKindFieldRefInput<$PrismaModel>
    not?: NestedEnumCompanySlotKindFilter<$PrismaModel> | $Enums.CompanySlotKind
  }

  export type EventScalarRelationFilter = {
    is?: EventWhereInput
    isNot?: EventWhereInput
  }

  export type StudentSlotBookingNullableScalarRelationFilter = {
    is?: StudentSlotBookingWhereInput | null
    isNot?: StudentSlotBookingWhereInput | null
  }

  export type CompanyTimeSlotEventIdCompanyIdTableNumberStartsAtCompoundUniqueInput = {
    eventId: string
    companyId: string
    tableNumber: number
    startsAt: Date | string
  }

  export type CompanyTimeSlotCountOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tableNumber?: SortOrder
    label?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    slotKind?: SortOrder
    adminBlockReason?: SortOrder
  }

  export type CompanyTimeSlotAvgOrderByAggregateInput = {
    tableNumber?: SortOrder
  }

  export type CompanyTimeSlotMaxOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tableNumber?: SortOrder
    label?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    slotKind?: SortOrder
    adminBlockReason?: SortOrder
  }

  export type CompanyTimeSlotMinOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tableNumber?: SortOrder
    label?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    slotKind?: SortOrder
    adminBlockReason?: SortOrder
  }

  export type CompanyTimeSlotSumOrderByAggregateInput = {
    tableNumber?: SortOrder
  }

  export type EnumCompanySlotKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CompanySlotKind | EnumCompanySlotKindFieldRefInput<$PrismaModel>
    in?: $Enums.CompanySlotKind[] | ListEnumCompanySlotKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.CompanySlotKind[] | ListEnumCompanySlotKindFieldRefInput<$PrismaModel>
    not?: NestedEnumCompanySlotKindWithAggregatesFilter<$PrismaModel> | $Enums.CompanySlotKind
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCompanySlotKindFilter<$PrismaModel>
    _max?: NestedEnumCompanySlotKindFilter<$PrismaModel>
  }

  export type StudentProfileScalarRelationFilter = {
    is?: StudentProfileWhereInput
    isNot?: StudentProfileWhereInput
  }

  export type StudentSlotBookingListRelationFilter = {
    every?: StudentSlotBookingWhereInput
    some?: StudentSlotBookingWhereInput
    none?: StudentSlotBookingWhereInput
  }

  export type StudentSlotBookingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StudentRegistrationEventIdStudentIdCompoundUniqueInput = {
    eventId: string
    studentId: string
  }

  export type StudentRegistrationCountOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    studentId?: SortOrder
    resumeObjectKey?: SortOrder
    resumeFileName?: SortOrder
    createdAt?: SortOrder
  }

  export type StudentRegistrationMaxOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    studentId?: SortOrder
    resumeObjectKey?: SortOrder
    resumeFileName?: SortOrder
    createdAt?: SortOrder
  }

  export type StudentRegistrationMinOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    studentId?: SortOrder
    resumeObjectKey?: SortOrder
    resumeFileName?: SortOrder
    createdAt?: SortOrder
  }

  export type StudentRegistrationScalarRelationFilter = {
    is?: StudentRegistrationWhereInput
    isNot?: StudentRegistrationWhereInput
  }

  export type CompanyTimeSlotScalarRelationFilter = {
    is?: CompanyTimeSlotWhereInput
    isNot?: CompanyTimeSlotWhereInput
  }

  export type StudentSlotBookingCountOrderByAggregateInput = {
    id?: SortOrder
    registrationId?: SortOrder
    slotId?: SortOrder
    createdAt?: SortOrder
  }

  export type StudentSlotBookingMaxOrderByAggregateInput = {
    id?: SortOrder
    registrationId?: SortOrder
    slotId?: SortOrder
    createdAt?: SortOrder
  }

  export type StudentSlotBookingMinOrderByAggregateInput = {
    id?: SortOrder
    registrationId?: SortOrder
    slotId?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumSponsorshipTierFilter<$PrismaModel = never> = {
    equals?: $Enums.SponsorshipTier | EnumSponsorshipTierFieldRefInput<$PrismaModel>
    in?: $Enums.SponsorshipTier[] | ListEnumSponsorshipTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.SponsorshipTier[] | ListEnumSponsorshipTierFieldRefInput<$PrismaModel>
    not?: NestedEnumSponsorshipTierFilter<$PrismaModel> | $Enums.SponsorshipTier
  }

  export type EnumHoldStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.HoldStatus | EnumHoldStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HoldStatus[] | ListEnumHoldStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HoldStatus[] | ListEnumHoldStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHoldStatusFilter<$PrismaModel> | $Enums.HoldStatus
  }

  export type SponsorshipHoldCountOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
  }

  export type SponsorshipHoldAvgOrderByAggregateInput = {
    tables?: SortOrder
  }

  export type SponsorshipHoldMaxOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
  }

  export type SponsorshipHoldMinOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    expiresAt?: SortOrder
    status?: SortOrder
  }

  export type SponsorshipHoldSumOrderByAggregateInput = {
    tables?: SortOrder
  }

  export type EnumSponsorshipTierWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SponsorshipTier | EnumSponsorshipTierFieldRefInput<$PrismaModel>
    in?: $Enums.SponsorshipTier[] | ListEnumSponsorshipTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.SponsorshipTier[] | ListEnumSponsorshipTierFieldRefInput<$PrismaModel>
    not?: NestedEnumSponsorshipTierWithAggregatesFilter<$PrismaModel> | $Enums.SponsorshipTier
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSponsorshipTierFilter<$PrismaModel>
    _max?: NestedEnumSponsorshipTierFilter<$PrismaModel>
  }

  export type EnumHoldStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HoldStatus | EnumHoldStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HoldStatus[] | ListEnumHoldStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HoldStatus[] | ListEnumHoldStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHoldStatusWithAggregatesFilter<$PrismaModel> | $Enums.HoldStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumHoldStatusFilter<$PrismaModel>
    _max?: NestedEnumHoldStatusFilter<$PrismaModel>
  }

  export type SponsorshipEventIdCompanyIdCompoundUniqueInput = {
    eventId: string
    companyId: string
  }

  export type SponsorshipCountOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    squarePaymentId?: SortOrder
    paidAt?: SortOrder
  }

  export type SponsorshipAvgOrderByAggregateInput = {
    tables?: SortOrder
  }

  export type SponsorshipMaxOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    squarePaymentId?: SortOrder
    paidAt?: SortOrder
  }

  export type SponsorshipMinOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    companyId?: SortOrder
    tier?: SortOrder
    tables?: SortOrder
    squarePaymentId?: SortOrder
    paidAt?: SortOrder
  }

  export type SponsorshipSumOrderByAggregateInput = {
    tables?: SortOrder
  }

  export type UserCreateNestedOneWithoutPostsInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    connect?: UserWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type UserUpdateOneRequiredWithoutPostsNestedInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    upsert?: UserUpsertWithoutPostsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPostsInput, UserUpdateWithoutPostsInput>, UserUncheckedUpdateWithoutPostsInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserCreateNestedOneWithoutAccountsInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserUpdateOneRequiredWithoutAccountsNestedInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    upsert?: UserUpsertWithoutAccountsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAccountsInput, UserUpdateWithoutAccountsInput>, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    upsert?: UserUpsertWithoutSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSessionsInput, UserUpdateWithoutSessionsInput>, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type AccountCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type SessionCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type StudentProfileCreateNestedOneWithoutUserInput = {
    create?: XOR<StudentProfileCreateWithoutUserInput, StudentProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: StudentProfileCreateOrConnectWithoutUserInput
    connect?: StudentProfileWhereUniqueInput
  }

  export type EmployerProfileCreateNestedOneWithoutUserInput = {
    create?: XOR<EmployerProfileCreateWithoutUserInput, EmployerProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: EmployerProfileCreateOrConnectWithoutUserInput
    connect?: EmployerProfileWhereUniqueInput
  }

  export type PostCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type AccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type StudentProfileUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<StudentProfileCreateWithoutUserInput, StudentProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: StudentProfileCreateOrConnectWithoutUserInput
    connect?: StudentProfileWhereUniqueInput
  }

  export type EmployerProfileUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<EmployerProfileCreateWithoutUserInput, EmployerProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: EmployerProfileCreateOrConnectWithoutUserInput
    connect?: EmployerProfileWhereUniqueInput
  }

  export type PostUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type AccountUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type SessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type StudentProfileUpdateOneWithoutUserNestedInput = {
    create?: XOR<StudentProfileCreateWithoutUserInput, StudentProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: StudentProfileCreateOrConnectWithoutUserInput
    upsert?: StudentProfileUpsertWithoutUserInput
    disconnect?: StudentProfileWhereInput | boolean
    delete?: StudentProfileWhereInput | boolean
    connect?: StudentProfileWhereUniqueInput
    update?: XOR<XOR<StudentProfileUpdateToOneWithWhereWithoutUserInput, StudentProfileUpdateWithoutUserInput>, StudentProfileUncheckedUpdateWithoutUserInput>
  }

  export type EmployerProfileUpdateOneWithoutUserNestedInput = {
    create?: XOR<EmployerProfileCreateWithoutUserInput, EmployerProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: EmployerProfileCreateOrConnectWithoutUserInput
    upsert?: EmployerProfileUpsertWithoutUserInput
    disconnect?: EmployerProfileWhereInput | boolean
    delete?: EmployerProfileWhereInput | boolean
    connect?: EmployerProfileWhereUniqueInput
    update?: XOR<XOR<EmployerProfileUpdateToOneWithWhereWithoutUserInput, EmployerProfileUpdateWithoutUserInput>, EmployerProfileUncheckedUpdateWithoutUserInput>
  }

  export type PostUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutCreatedByInput | PostUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutCreatedByInput | PostUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: PostUpdateManyWithWhereWithoutCreatedByInput | PostUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type AccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type StudentProfileUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<StudentProfileCreateWithoutUserInput, StudentProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: StudentProfileCreateOrConnectWithoutUserInput
    upsert?: StudentProfileUpsertWithoutUserInput
    disconnect?: StudentProfileWhereInput | boolean
    delete?: StudentProfileWhereInput | boolean
    connect?: StudentProfileWhereUniqueInput
    update?: XOR<XOR<StudentProfileUpdateToOneWithWhereWithoutUserInput, StudentProfileUpdateWithoutUserInput>, StudentProfileUncheckedUpdateWithoutUserInput>
  }

  export type EmployerProfileUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<EmployerProfileCreateWithoutUserInput, EmployerProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: EmployerProfileCreateOrConnectWithoutUserInput
    upsert?: EmployerProfileUpsertWithoutUserInput
    disconnect?: EmployerProfileWhereInput | boolean
    delete?: EmployerProfileWhereInput | boolean
    connect?: EmployerProfileWhereUniqueInput
    update?: XOR<XOR<EmployerProfileUpdateToOneWithWhereWithoutUserInput, EmployerProfileUpdateWithoutUserInput>, EmployerProfileUncheckedUpdateWithoutUserInput>
  }

  export type PostUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutCreatedByInput | PostUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutCreatedByInput | PostUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: PostUpdateManyWithWhereWithoutCreatedByInput | PostUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutStudentInput = {
    create?: XOR<UserCreateWithoutStudentInput, UserUncheckedCreateWithoutStudentInput>
    connectOrCreate?: UserCreateOrConnectWithoutStudentInput
    connect?: UserWhereUniqueInput
  }

  export type StudentRegistrationCreateNestedManyWithoutStudentInput = {
    create?: XOR<StudentRegistrationCreateWithoutStudentInput, StudentRegistrationUncheckedCreateWithoutStudentInput> | StudentRegistrationCreateWithoutStudentInput[] | StudentRegistrationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutStudentInput | StudentRegistrationCreateOrConnectWithoutStudentInput[]
    createMany?: StudentRegistrationCreateManyStudentInputEnvelope
    connect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
  }

  export type StudentRegistrationUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<StudentRegistrationCreateWithoutStudentInput, StudentRegistrationUncheckedCreateWithoutStudentInput> | StudentRegistrationCreateWithoutStudentInput[] | StudentRegistrationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutStudentInput | StudentRegistrationCreateOrConnectWithoutStudentInput[]
    createMany?: StudentRegistrationCreateManyStudentInputEnvelope
    connect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutStudentNestedInput = {
    create?: XOR<UserCreateWithoutStudentInput, UserUncheckedCreateWithoutStudentInput>
    connectOrCreate?: UserCreateOrConnectWithoutStudentInput
    upsert?: UserUpsertWithoutStudentInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutStudentInput, UserUpdateWithoutStudentInput>, UserUncheckedUpdateWithoutStudentInput>
  }

  export type StudentRegistrationUpdateManyWithoutStudentNestedInput = {
    create?: XOR<StudentRegistrationCreateWithoutStudentInput, StudentRegistrationUncheckedCreateWithoutStudentInput> | StudentRegistrationCreateWithoutStudentInput[] | StudentRegistrationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutStudentInput | StudentRegistrationCreateOrConnectWithoutStudentInput[]
    upsert?: StudentRegistrationUpsertWithWhereUniqueWithoutStudentInput | StudentRegistrationUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: StudentRegistrationCreateManyStudentInputEnvelope
    set?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    disconnect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    delete?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    connect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    update?: StudentRegistrationUpdateWithWhereUniqueWithoutStudentInput | StudentRegistrationUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: StudentRegistrationUpdateManyWithWhereWithoutStudentInput | StudentRegistrationUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: StudentRegistrationScalarWhereInput | StudentRegistrationScalarWhereInput[]
  }

  export type StudentRegistrationUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<StudentRegistrationCreateWithoutStudentInput, StudentRegistrationUncheckedCreateWithoutStudentInput> | StudentRegistrationCreateWithoutStudentInput[] | StudentRegistrationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutStudentInput | StudentRegistrationCreateOrConnectWithoutStudentInput[]
    upsert?: StudentRegistrationUpsertWithWhereUniqueWithoutStudentInput | StudentRegistrationUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: StudentRegistrationCreateManyStudentInputEnvelope
    set?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    disconnect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    delete?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    connect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    update?: StudentRegistrationUpdateWithWhereUniqueWithoutStudentInput | StudentRegistrationUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: StudentRegistrationUpdateManyWithWhereWithoutStudentInput | StudentRegistrationUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: StudentRegistrationScalarWhereInput | StudentRegistrationScalarWhereInput[]
  }

  export type EmployerProfileCreateseekingMajorsInput = {
    set: string[]
  }

  export type EmployerProfileCreateseekingForInput = {
    set: string[]
  }

  export type UserCreateNestedOneWithoutEmployerInput = {
    create?: XOR<UserCreateWithoutEmployerInput, UserUncheckedCreateWithoutEmployerInput>
    connectOrCreate?: UserCreateOrConnectWithoutEmployerInput
    connect?: UserWhereUniqueInput
  }

  export type CompanyCreateNestedOneWithoutEmployersInput = {
    create?: XOR<CompanyCreateWithoutEmployersInput, CompanyUncheckedCreateWithoutEmployersInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutEmployersInput
    connect?: CompanyWhereUniqueInput
  }

  export type EmployerProfileUpdateseekingMajorsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type EmployerProfileUpdateseekingForInput = {
    set?: string[]
    push?: string | string[]
  }

  export type UserUpdateOneRequiredWithoutEmployerNestedInput = {
    create?: XOR<UserCreateWithoutEmployerInput, UserUncheckedCreateWithoutEmployerInput>
    connectOrCreate?: UserCreateOrConnectWithoutEmployerInput
    upsert?: UserUpsertWithoutEmployerInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutEmployerInput, UserUpdateWithoutEmployerInput>, UserUncheckedUpdateWithoutEmployerInput>
  }

  export type CompanyUpdateOneRequiredWithoutEmployersNestedInput = {
    create?: XOR<CompanyCreateWithoutEmployersInput, CompanyUncheckedCreateWithoutEmployersInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutEmployersInput
    upsert?: CompanyUpsertWithoutEmployersInput
    connect?: CompanyWhereUniqueInput
    update?: XOR<XOR<CompanyUpdateToOneWithWhereWithoutEmployersInput, CompanyUpdateWithoutEmployersInput>, CompanyUncheckedUpdateWithoutEmployersInput>
  }

  export type EmployerProfileCreateNestedManyWithoutCompanyInput = {
    create?: XOR<EmployerProfileCreateWithoutCompanyInput, EmployerProfileUncheckedCreateWithoutCompanyInput> | EmployerProfileCreateWithoutCompanyInput[] | EmployerProfileUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: EmployerProfileCreateOrConnectWithoutCompanyInput | EmployerProfileCreateOrConnectWithoutCompanyInput[]
    createMany?: EmployerProfileCreateManyCompanyInputEnvelope
    connect?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
  }

  export type CompanyTimeSlotCreateNestedManyWithoutCompanyInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutCompanyInput, CompanyTimeSlotUncheckedCreateWithoutCompanyInput> | CompanyTimeSlotCreateWithoutCompanyInput[] | CompanyTimeSlotUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutCompanyInput | CompanyTimeSlotCreateOrConnectWithoutCompanyInput[]
    createMany?: CompanyTimeSlotCreateManyCompanyInputEnvelope
    connect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
  }

  export type SponsorshipHoldCreateNestedManyWithoutCompanyInput = {
    create?: XOR<SponsorshipHoldCreateWithoutCompanyInput, SponsorshipHoldUncheckedCreateWithoutCompanyInput> | SponsorshipHoldCreateWithoutCompanyInput[] | SponsorshipHoldUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: SponsorshipHoldCreateOrConnectWithoutCompanyInput | SponsorshipHoldCreateOrConnectWithoutCompanyInput[]
    createMany?: SponsorshipHoldCreateManyCompanyInputEnvelope
    connect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
  }

  export type SponsorshipCreateNestedManyWithoutCompanyInput = {
    create?: XOR<SponsorshipCreateWithoutCompanyInput, SponsorshipUncheckedCreateWithoutCompanyInput> | SponsorshipCreateWithoutCompanyInput[] | SponsorshipUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: SponsorshipCreateOrConnectWithoutCompanyInput | SponsorshipCreateOrConnectWithoutCompanyInput[]
    createMany?: SponsorshipCreateManyCompanyInputEnvelope
    connect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
  }

  export type EmployerProfileUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<EmployerProfileCreateWithoutCompanyInput, EmployerProfileUncheckedCreateWithoutCompanyInput> | EmployerProfileCreateWithoutCompanyInput[] | EmployerProfileUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: EmployerProfileCreateOrConnectWithoutCompanyInput | EmployerProfileCreateOrConnectWithoutCompanyInput[]
    createMany?: EmployerProfileCreateManyCompanyInputEnvelope
    connect?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
  }

  export type CompanyTimeSlotUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutCompanyInput, CompanyTimeSlotUncheckedCreateWithoutCompanyInput> | CompanyTimeSlotCreateWithoutCompanyInput[] | CompanyTimeSlotUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutCompanyInput | CompanyTimeSlotCreateOrConnectWithoutCompanyInput[]
    createMany?: CompanyTimeSlotCreateManyCompanyInputEnvelope
    connect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
  }

  export type SponsorshipHoldUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<SponsorshipHoldCreateWithoutCompanyInput, SponsorshipHoldUncheckedCreateWithoutCompanyInput> | SponsorshipHoldCreateWithoutCompanyInput[] | SponsorshipHoldUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: SponsorshipHoldCreateOrConnectWithoutCompanyInput | SponsorshipHoldCreateOrConnectWithoutCompanyInput[]
    createMany?: SponsorshipHoldCreateManyCompanyInputEnvelope
    connect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
  }

  export type SponsorshipUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<SponsorshipCreateWithoutCompanyInput, SponsorshipUncheckedCreateWithoutCompanyInput> | SponsorshipCreateWithoutCompanyInput[] | SponsorshipUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: SponsorshipCreateOrConnectWithoutCompanyInput | SponsorshipCreateOrConnectWithoutCompanyInput[]
    createMany?: SponsorshipCreateManyCompanyInputEnvelope
    connect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
  }

  export type EnumEmployerApprovalStatusFieldUpdateOperationsInput = {
    set?: $Enums.EmployerApprovalStatus
  }

  export type EmployerProfileUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<EmployerProfileCreateWithoutCompanyInput, EmployerProfileUncheckedCreateWithoutCompanyInput> | EmployerProfileCreateWithoutCompanyInput[] | EmployerProfileUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: EmployerProfileCreateOrConnectWithoutCompanyInput | EmployerProfileCreateOrConnectWithoutCompanyInput[]
    upsert?: EmployerProfileUpsertWithWhereUniqueWithoutCompanyInput | EmployerProfileUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: EmployerProfileCreateManyCompanyInputEnvelope
    set?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
    disconnect?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
    delete?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
    connect?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
    update?: EmployerProfileUpdateWithWhereUniqueWithoutCompanyInput | EmployerProfileUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: EmployerProfileUpdateManyWithWhereWithoutCompanyInput | EmployerProfileUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: EmployerProfileScalarWhereInput | EmployerProfileScalarWhereInput[]
  }

  export type CompanyTimeSlotUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutCompanyInput, CompanyTimeSlotUncheckedCreateWithoutCompanyInput> | CompanyTimeSlotCreateWithoutCompanyInput[] | CompanyTimeSlotUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutCompanyInput | CompanyTimeSlotCreateOrConnectWithoutCompanyInput[]
    upsert?: CompanyTimeSlotUpsertWithWhereUniqueWithoutCompanyInput | CompanyTimeSlotUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: CompanyTimeSlotCreateManyCompanyInputEnvelope
    set?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    disconnect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    delete?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    connect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    update?: CompanyTimeSlotUpdateWithWhereUniqueWithoutCompanyInput | CompanyTimeSlotUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: CompanyTimeSlotUpdateManyWithWhereWithoutCompanyInput | CompanyTimeSlotUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: CompanyTimeSlotScalarWhereInput | CompanyTimeSlotScalarWhereInput[]
  }

  export type SponsorshipHoldUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<SponsorshipHoldCreateWithoutCompanyInput, SponsorshipHoldUncheckedCreateWithoutCompanyInput> | SponsorshipHoldCreateWithoutCompanyInput[] | SponsorshipHoldUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: SponsorshipHoldCreateOrConnectWithoutCompanyInput | SponsorshipHoldCreateOrConnectWithoutCompanyInput[]
    upsert?: SponsorshipHoldUpsertWithWhereUniqueWithoutCompanyInput | SponsorshipHoldUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: SponsorshipHoldCreateManyCompanyInputEnvelope
    set?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    disconnect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    delete?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    connect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    update?: SponsorshipHoldUpdateWithWhereUniqueWithoutCompanyInput | SponsorshipHoldUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: SponsorshipHoldUpdateManyWithWhereWithoutCompanyInput | SponsorshipHoldUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: SponsorshipHoldScalarWhereInput | SponsorshipHoldScalarWhereInput[]
  }

  export type SponsorshipUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<SponsorshipCreateWithoutCompanyInput, SponsorshipUncheckedCreateWithoutCompanyInput> | SponsorshipCreateWithoutCompanyInput[] | SponsorshipUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: SponsorshipCreateOrConnectWithoutCompanyInput | SponsorshipCreateOrConnectWithoutCompanyInput[]
    upsert?: SponsorshipUpsertWithWhereUniqueWithoutCompanyInput | SponsorshipUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: SponsorshipCreateManyCompanyInputEnvelope
    set?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    disconnect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    delete?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    connect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    update?: SponsorshipUpdateWithWhereUniqueWithoutCompanyInput | SponsorshipUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: SponsorshipUpdateManyWithWhereWithoutCompanyInput | SponsorshipUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: SponsorshipScalarWhereInput | SponsorshipScalarWhereInput[]
  }

  export type EmployerProfileUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<EmployerProfileCreateWithoutCompanyInput, EmployerProfileUncheckedCreateWithoutCompanyInput> | EmployerProfileCreateWithoutCompanyInput[] | EmployerProfileUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: EmployerProfileCreateOrConnectWithoutCompanyInput | EmployerProfileCreateOrConnectWithoutCompanyInput[]
    upsert?: EmployerProfileUpsertWithWhereUniqueWithoutCompanyInput | EmployerProfileUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: EmployerProfileCreateManyCompanyInputEnvelope
    set?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
    disconnect?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
    delete?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
    connect?: EmployerProfileWhereUniqueInput | EmployerProfileWhereUniqueInput[]
    update?: EmployerProfileUpdateWithWhereUniqueWithoutCompanyInput | EmployerProfileUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: EmployerProfileUpdateManyWithWhereWithoutCompanyInput | EmployerProfileUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: EmployerProfileScalarWhereInput | EmployerProfileScalarWhereInput[]
  }

  export type CompanyTimeSlotUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutCompanyInput, CompanyTimeSlotUncheckedCreateWithoutCompanyInput> | CompanyTimeSlotCreateWithoutCompanyInput[] | CompanyTimeSlotUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutCompanyInput | CompanyTimeSlotCreateOrConnectWithoutCompanyInput[]
    upsert?: CompanyTimeSlotUpsertWithWhereUniqueWithoutCompanyInput | CompanyTimeSlotUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: CompanyTimeSlotCreateManyCompanyInputEnvelope
    set?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    disconnect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    delete?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    connect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    update?: CompanyTimeSlotUpdateWithWhereUniqueWithoutCompanyInput | CompanyTimeSlotUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: CompanyTimeSlotUpdateManyWithWhereWithoutCompanyInput | CompanyTimeSlotUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: CompanyTimeSlotScalarWhereInput | CompanyTimeSlotScalarWhereInput[]
  }

  export type SponsorshipHoldUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<SponsorshipHoldCreateWithoutCompanyInput, SponsorshipHoldUncheckedCreateWithoutCompanyInput> | SponsorshipHoldCreateWithoutCompanyInput[] | SponsorshipHoldUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: SponsorshipHoldCreateOrConnectWithoutCompanyInput | SponsorshipHoldCreateOrConnectWithoutCompanyInput[]
    upsert?: SponsorshipHoldUpsertWithWhereUniqueWithoutCompanyInput | SponsorshipHoldUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: SponsorshipHoldCreateManyCompanyInputEnvelope
    set?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    disconnect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    delete?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    connect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    update?: SponsorshipHoldUpdateWithWhereUniqueWithoutCompanyInput | SponsorshipHoldUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: SponsorshipHoldUpdateManyWithWhereWithoutCompanyInput | SponsorshipHoldUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: SponsorshipHoldScalarWhereInput | SponsorshipHoldScalarWhereInput[]
  }

  export type SponsorshipUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<SponsorshipCreateWithoutCompanyInput, SponsorshipUncheckedCreateWithoutCompanyInput> | SponsorshipCreateWithoutCompanyInput[] | SponsorshipUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: SponsorshipCreateOrConnectWithoutCompanyInput | SponsorshipCreateOrConnectWithoutCompanyInput[]
    upsert?: SponsorshipUpsertWithWhereUniqueWithoutCompanyInput | SponsorshipUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: SponsorshipCreateManyCompanyInputEnvelope
    set?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    disconnect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    delete?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    connect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    update?: SponsorshipUpdateWithWhereUniqueWithoutCompanyInput | SponsorshipUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: SponsorshipUpdateManyWithWhereWithoutCompanyInput | SponsorshipUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: SponsorshipScalarWhereInput | SponsorshipScalarWhereInput[]
  }

  export type CompanyTimeSlotCreateNestedManyWithoutEventInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutEventInput, CompanyTimeSlotUncheckedCreateWithoutEventInput> | CompanyTimeSlotCreateWithoutEventInput[] | CompanyTimeSlotUncheckedCreateWithoutEventInput[]
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutEventInput | CompanyTimeSlotCreateOrConnectWithoutEventInput[]
    createMany?: CompanyTimeSlotCreateManyEventInputEnvelope
    connect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
  }

  export type StudentRegistrationCreateNestedManyWithoutEventInput = {
    create?: XOR<StudentRegistrationCreateWithoutEventInput, StudentRegistrationUncheckedCreateWithoutEventInput> | StudentRegistrationCreateWithoutEventInput[] | StudentRegistrationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutEventInput | StudentRegistrationCreateOrConnectWithoutEventInput[]
    createMany?: StudentRegistrationCreateManyEventInputEnvelope
    connect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
  }

  export type SponsorshipHoldCreateNestedManyWithoutEventInput = {
    create?: XOR<SponsorshipHoldCreateWithoutEventInput, SponsorshipHoldUncheckedCreateWithoutEventInput> | SponsorshipHoldCreateWithoutEventInput[] | SponsorshipHoldUncheckedCreateWithoutEventInput[]
    connectOrCreate?: SponsorshipHoldCreateOrConnectWithoutEventInput | SponsorshipHoldCreateOrConnectWithoutEventInput[]
    createMany?: SponsorshipHoldCreateManyEventInputEnvelope
    connect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
  }

  export type SponsorshipCreateNestedManyWithoutEventInput = {
    create?: XOR<SponsorshipCreateWithoutEventInput, SponsorshipUncheckedCreateWithoutEventInput> | SponsorshipCreateWithoutEventInput[] | SponsorshipUncheckedCreateWithoutEventInput[]
    connectOrCreate?: SponsorshipCreateOrConnectWithoutEventInput | SponsorshipCreateOrConnectWithoutEventInput[]
    createMany?: SponsorshipCreateManyEventInputEnvelope
    connect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
  }

  export type CompanyTimeSlotUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutEventInput, CompanyTimeSlotUncheckedCreateWithoutEventInput> | CompanyTimeSlotCreateWithoutEventInput[] | CompanyTimeSlotUncheckedCreateWithoutEventInput[]
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutEventInput | CompanyTimeSlotCreateOrConnectWithoutEventInput[]
    createMany?: CompanyTimeSlotCreateManyEventInputEnvelope
    connect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
  }

  export type StudentRegistrationUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<StudentRegistrationCreateWithoutEventInput, StudentRegistrationUncheckedCreateWithoutEventInput> | StudentRegistrationCreateWithoutEventInput[] | StudentRegistrationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutEventInput | StudentRegistrationCreateOrConnectWithoutEventInput[]
    createMany?: StudentRegistrationCreateManyEventInputEnvelope
    connect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
  }

  export type SponsorshipHoldUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<SponsorshipHoldCreateWithoutEventInput, SponsorshipHoldUncheckedCreateWithoutEventInput> | SponsorshipHoldCreateWithoutEventInput[] | SponsorshipHoldUncheckedCreateWithoutEventInput[]
    connectOrCreate?: SponsorshipHoldCreateOrConnectWithoutEventInput | SponsorshipHoldCreateOrConnectWithoutEventInput[]
    createMany?: SponsorshipHoldCreateManyEventInputEnvelope
    connect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
  }

  export type SponsorshipUncheckedCreateNestedManyWithoutEventInput = {
    create?: XOR<SponsorshipCreateWithoutEventInput, SponsorshipUncheckedCreateWithoutEventInput> | SponsorshipCreateWithoutEventInput[] | SponsorshipUncheckedCreateWithoutEventInput[]
    connectOrCreate?: SponsorshipCreateOrConnectWithoutEventInput | SponsorshipCreateOrConnectWithoutEventInput[]
    createMany?: SponsorshipCreateManyEventInputEnvelope
    connect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
  }

  export type EnumStudentRegistrationModeFieldUpdateOperationsInput = {
    set?: $Enums.StudentRegistrationMode
  }

  export type CompanyTimeSlotUpdateManyWithoutEventNestedInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutEventInput, CompanyTimeSlotUncheckedCreateWithoutEventInput> | CompanyTimeSlotCreateWithoutEventInput[] | CompanyTimeSlotUncheckedCreateWithoutEventInput[]
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutEventInput | CompanyTimeSlotCreateOrConnectWithoutEventInput[]
    upsert?: CompanyTimeSlotUpsertWithWhereUniqueWithoutEventInput | CompanyTimeSlotUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: CompanyTimeSlotCreateManyEventInputEnvelope
    set?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    disconnect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    delete?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    connect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    update?: CompanyTimeSlotUpdateWithWhereUniqueWithoutEventInput | CompanyTimeSlotUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: CompanyTimeSlotUpdateManyWithWhereWithoutEventInput | CompanyTimeSlotUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: CompanyTimeSlotScalarWhereInput | CompanyTimeSlotScalarWhereInput[]
  }

  export type StudentRegistrationUpdateManyWithoutEventNestedInput = {
    create?: XOR<StudentRegistrationCreateWithoutEventInput, StudentRegistrationUncheckedCreateWithoutEventInput> | StudentRegistrationCreateWithoutEventInput[] | StudentRegistrationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutEventInput | StudentRegistrationCreateOrConnectWithoutEventInput[]
    upsert?: StudentRegistrationUpsertWithWhereUniqueWithoutEventInput | StudentRegistrationUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: StudentRegistrationCreateManyEventInputEnvelope
    set?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    disconnect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    delete?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    connect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    update?: StudentRegistrationUpdateWithWhereUniqueWithoutEventInput | StudentRegistrationUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: StudentRegistrationUpdateManyWithWhereWithoutEventInput | StudentRegistrationUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: StudentRegistrationScalarWhereInput | StudentRegistrationScalarWhereInput[]
  }

  export type SponsorshipHoldUpdateManyWithoutEventNestedInput = {
    create?: XOR<SponsorshipHoldCreateWithoutEventInput, SponsorshipHoldUncheckedCreateWithoutEventInput> | SponsorshipHoldCreateWithoutEventInput[] | SponsorshipHoldUncheckedCreateWithoutEventInput[]
    connectOrCreate?: SponsorshipHoldCreateOrConnectWithoutEventInput | SponsorshipHoldCreateOrConnectWithoutEventInput[]
    upsert?: SponsorshipHoldUpsertWithWhereUniqueWithoutEventInput | SponsorshipHoldUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: SponsorshipHoldCreateManyEventInputEnvelope
    set?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    disconnect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    delete?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    connect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    update?: SponsorshipHoldUpdateWithWhereUniqueWithoutEventInput | SponsorshipHoldUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: SponsorshipHoldUpdateManyWithWhereWithoutEventInput | SponsorshipHoldUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: SponsorshipHoldScalarWhereInput | SponsorshipHoldScalarWhereInput[]
  }

  export type SponsorshipUpdateManyWithoutEventNestedInput = {
    create?: XOR<SponsorshipCreateWithoutEventInput, SponsorshipUncheckedCreateWithoutEventInput> | SponsorshipCreateWithoutEventInput[] | SponsorshipUncheckedCreateWithoutEventInput[]
    connectOrCreate?: SponsorshipCreateOrConnectWithoutEventInput | SponsorshipCreateOrConnectWithoutEventInput[]
    upsert?: SponsorshipUpsertWithWhereUniqueWithoutEventInput | SponsorshipUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: SponsorshipCreateManyEventInputEnvelope
    set?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    disconnect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    delete?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    connect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    update?: SponsorshipUpdateWithWhereUniqueWithoutEventInput | SponsorshipUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: SponsorshipUpdateManyWithWhereWithoutEventInput | SponsorshipUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: SponsorshipScalarWhereInput | SponsorshipScalarWhereInput[]
  }

  export type CompanyTimeSlotUncheckedUpdateManyWithoutEventNestedInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutEventInput, CompanyTimeSlotUncheckedCreateWithoutEventInput> | CompanyTimeSlotCreateWithoutEventInput[] | CompanyTimeSlotUncheckedCreateWithoutEventInput[]
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutEventInput | CompanyTimeSlotCreateOrConnectWithoutEventInput[]
    upsert?: CompanyTimeSlotUpsertWithWhereUniqueWithoutEventInput | CompanyTimeSlotUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: CompanyTimeSlotCreateManyEventInputEnvelope
    set?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    disconnect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    delete?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    connect?: CompanyTimeSlotWhereUniqueInput | CompanyTimeSlotWhereUniqueInput[]
    update?: CompanyTimeSlotUpdateWithWhereUniqueWithoutEventInput | CompanyTimeSlotUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: CompanyTimeSlotUpdateManyWithWhereWithoutEventInput | CompanyTimeSlotUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: CompanyTimeSlotScalarWhereInput | CompanyTimeSlotScalarWhereInput[]
  }

  export type StudentRegistrationUncheckedUpdateManyWithoutEventNestedInput = {
    create?: XOR<StudentRegistrationCreateWithoutEventInput, StudentRegistrationUncheckedCreateWithoutEventInput> | StudentRegistrationCreateWithoutEventInput[] | StudentRegistrationUncheckedCreateWithoutEventInput[]
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutEventInput | StudentRegistrationCreateOrConnectWithoutEventInput[]
    upsert?: StudentRegistrationUpsertWithWhereUniqueWithoutEventInput | StudentRegistrationUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: StudentRegistrationCreateManyEventInputEnvelope
    set?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    disconnect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    delete?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    connect?: StudentRegistrationWhereUniqueInput | StudentRegistrationWhereUniqueInput[]
    update?: StudentRegistrationUpdateWithWhereUniqueWithoutEventInput | StudentRegistrationUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: StudentRegistrationUpdateManyWithWhereWithoutEventInput | StudentRegistrationUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: StudentRegistrationScalarWhereInput | StudentRegistrationScalarWhereInput[]
  }

  export type SponsorshipHoldUncheckedUpdateManyWithoutEventNestedInput = {
    create?: XOR<SponsorshipHoldCreateWithoutEventInput, SponsorshipHoldUncheckedCreateWithoutEventInput> | SponsorshipHoldCreateWithoutEventInput[] | SponsorshipHoldUncheckedCreateWithoutEventInput[]
    connectOrCreate?: SponsorshipHoldCreateOrConnectWithoutEventInput | SponsorshipHoldCreateOrConnectWithoutEventInput[]
    upsert?: SponsorshipHoldUpsertWithWhereUniqueWithoutEventInput | SponsorshipHoldUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: SponsorshipHoldCreateManyEventInputEnvelope
    set?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    disconnect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    delete?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    connect?: SponsorshipHoldWhereUniqueInput | SponsorshipHoldWhereUniqueInput[]
    update?: SponsorshipHoldUpdateWithWhereUniqueWithoutEventInput | SponsorshipHoldUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: SponsorshipHoldUpdateManyWithWhereWithoutEventInput | SponsorshipHoldUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: SponsorshipHoldScalarWhereInput | SponsorshipHoldScalarWhereInput[]
  }

  export type SponsorshipUncheckedUpdateManyWithoutEventNestedInput = {
    create?: XOR<SponsorshipCreateWithoutEventInput, SponsorshipUncheckedCreateWithoutEventInput> | SponsorshipCreateWithoutEventInput[] | SponsorshipUncheckedCreateWithoutEventInput[]
    connectOrCreate?: SponsorshipCreateOrConnectWithoutEventInput | SponsorshipCreateOrConnectWithoutEventInput[]
    upsert?: SponsorshipUpsertWithWhereUniqueWithoutEventInput | SponsorshipUpsertWithWhereUniqueWithoutEventInput[]
    createMany?: SponsorshipCreateManyEventInputEnvelope
    set?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    disconnect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    delete?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    connect?: SponsorshipWhereUniqueInput | SponsorshipWhereUniqueInput[]
    update?: SponsorshipUpdateWithWhereUniqueWithoutEventInput | SponsorshipUpdateWithWhereUniqueWithoutEventInput[]
    updateMany?: SponsorshipUpdateManyWithWhereWithoutEventInput | SponsorshipUpdateManyWithWhereWithoutEventInput[]
    deleteMany?: SponsorshipScalarWhereInput | SponsorshipScalarWhereInput[]
  }

  export type EventCreateNestedOneWithoutTimeSlotsInput = {
    create?: XOR<EventCreateWithoutTimeSlotsInput, EventUncheckedCreateWithoutTimeSlotsInput>
    connectOrCreate?: EventCreateOrConnectWithoutTimeSlotsInput
    connect?: EventWhereUniqueInput
  }

  export type CompanyCreateNestedOneWithoutTimeSlotsInput = {
    create?: XOR<CompanyCreateWithoutTimeSlotsInput, CompanyUncheckedCreateWithoutTimeSlotsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutTimeSlotsInput
    connect?: CompanyWhereUniqueInput
  }

  export type StudentSlotBookingCreateNestedOneWithoutSlotInput = {
    create?: XOR<StudentSlotBookingCreateWithoutSlotInput, StudentSlotBookingUncheckedCreateWithoutSlotInput>
    connectOrCreate?: StudentSlotBookingCreateOrConnectWithoutSlotInput
    connect?: StudentSlotBookingWhereUniqueInput
  }

  export type StudentSlotBookingUncheckedCreateNestedOneWithoutSlotInput = {
    create?: XOR<StudentSlotBookingCreateWithoutSlotInput, StudentSlotBookingUncheckedCreateWithoutSlotInput>
    connectOrCreate?: StudentSlotBookingCreateOrConnectWithoutSlotInput
    connect?: StudentSlotBookingWhereUniqueInput
  }

  export type EnumCompanySlotKindFieldUpdateOperationsInput = {
    set?: $Enums.CompanySlotKind
  }

  export type EventUpdateOneRequiredWithoutTimeSlotsNestedInput = {
    create?: XOR<EventCreateWithoutTimeSlotsInput, EventUncheckedCreateWithoutTimeSlotsInput>
    connectOrCreate?: EventCreateOrConnectWithoutTimeSlotsInput
    upsert?: EventUpsertWithoutTimeSlotsInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutTimeSlotsInput, EventUpdateWithoutTimeSlotsInput>, EventUncheckedUpdateWithoutTimeSlotsInput>
  }

  export type CompanyUpdateOneRequiredWithoutTimeSlotsNestedInput = {
    create?: XOR<CompanyCreateWithoutTimeSlotsInput, CompanyUncheckedCreateWithoutTimeSlotsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutTimeSlotsInput
    upsert?: CompanyUpsertWithoutTimeSlotsInput
    connect?: CompanyWhereUniqueInput
    update?: XOR<XOR<CompanyUpdateToOneWithWhereWithoutTimeSlotsInput, CompanyUpdateWithoutTimeSlotsInput>, CompanyUncheckedUpdateWithoutTimeSlotsInput>
  }

  export type StudentSlotBookingUpdateOneWithoutSlotNestedInput = {
    create?: XOR<StudentSlotBookingCreateWithoutSlotInput, StudentSlotBookingUncheckedCreateWithoutSlotInput>
    connectOrCreate?: StudentSlotBookingCreateOrConnectWithoutSlotInput
    upsert?: StudentSlotBookingUpsertWithoutSlotInput
    disconnect?: StudentSlotBookingWhereInput | boolean
    delete?: StudentSlotBookingWhereInput | boolean
    connect?: StudentSlotBookingWhereUniqueInput
    update?: XOR<XOR<StudentSlotBookingUpdateToOneWithWhereWithoutSlotInput, StudentSlotBookingUpdateWithoutSlotInput>, StudentSlotBookingUncheckedUpdateWithoutSlotInput>
  }

  export type StudentSlotBookingUncheckedUpdateOneWithoutSlotNestedInput = {
    create?: XOR<StudentSlotBookingCreateWithoutSlotInput, StudentSlotBookingUncheckedCreateWithoutSlotInput>
    connectOrCreate?: StudentSlotBookingCreateOrConnectWithoutSlotInput
    upsert?: StudentSlotBookingUpsertWithoutSlotInput
    disconnect?: StudentSlotBookingWhereInput | boolean
    delete?: StudentSlotBookingWhereInput | boolean
    connect?: StudentSlotBookingWhereUniqueInput
    update?: XOR<XOR<StudentSlotBookingUpdateToOneWithWhereWithoutSlotInput, StudentSlotBookingUpdateWithoutSlotInput>, StudentSlotBookingUncheckedUpdateWithoutSlotInput>
  }

  export type EventCreateNestedOneWithoutRegistrationsInput = {
    create?: XOR<EventCreateWithoutRegistrationsInput, EventUncheckedCreateWithoutRegistrationsInput>
    connectOrCreate?: EventCreateOrConnectWithoutRegistrationsInput
    connect?: EventWhereUniqueInput
  }

  export type StudentProfileCreateNestedOneWithoutRegistrationsInput = {
    create?: XOR<StudentProfileCreateWithoutRegistrationsInput, StudentProfileUncheckedCreateWithoutRegistrationsInput>
    connectOrCreate?: StudentProfileCreateOrConnectWithoutRegistrationsInput
    connect?: StudentProfileWhereUniqueInput
  }

  export type StudentSlotBookingCreateNestedManyWithoutRegistrationInput = {
    create?: XOR<StudentSlotBookingCreateWithoutRegistrationInput, StudentSlotBookingUncheckedCreateWithoutRegistrationInput> | StudentSlotBookingCreateWithoutRegistrationInput[] | StudentSlotBookingUncheckedCreateWithoutRegistrationInput[]
    connectOrCreate?: StudentSlotBookingCreateOrConnectWithoutRegistrationInput | StudentSlotBookingCreateOrConnectWithoutRegistrationInput[]
    createMany?: StudentSlotBookingCreateManyRegistrationInputEnvelope
    connect?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
  }

  export type StudentSlotBookingUncheckedCreateNestedManyWithoutRegistrationInput = {
    create?: XOR<StudentSlotBookingCreateWithoutRegistrationInput, StudentSlotBookingUncheckedCreateWithoutRegistrationInput> | StudentSlotBookingCreateWithoutRegistrationInput[] | StudentSlotBookingUncheckedCreateWithoutRegistrationInput[]
    connectOrCreate?: StudentSlotBookingCreateOrConnectWithoutRegistrationInput | StudentSlotBookingCreateOrConnectWithoutRegistrationInput[]
    createMany?: StudentSlotBookingCreateManyRegistrationInputEnvelope
    connect?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
  }

  export type EventUpdateOneRequiredWithoutRegistrationsNestedInput = {
    create?: XOR<EventCreateWithoutRegistrationsInput, EventUncheckedCreateWithoutRegistrationsInput>
    connectOrCreate?: EventCreateOrConnectWithoutRegistrationsInput
    upsert?: EventUpsertWithoutRegistrationsInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutRegistrationsInput, EventUpdateWithoutRegistrationsInput>, EventUncheckedUpdateWithoutRegistrationsInput>
  }

  export type StudentProfileUpdateOneRequiredWithoutRegistrationsNestedInput = {
    create?: XOR<StudentProfileCreateWithoutRegistrationsInput, StudentProfileUncheckedCreateWithoutRegistrationsInput>
    connectOrCreate?: StudentProfileCreateOrConnectWithoutRegistrationsInput
    upsert?: StudentProfileUpsertWithoutRegistrationsInput
    connect?: StudentProfileWhereUniqueInput
    update?: XOR<XOR<StudentProfileUpdateToOneWithWhereWithoutRegistrationsInput, StudentProfileUpdateWithoutRegistrationsInput>, StudentProfileUncheckedUpdateWithoutRegistrationsInput>
  }

  export type StudentSlotBookingUpdateManyWithoutRegistrationNestedInput = {
    create?: XOR<StudentSlotBookingCreateWithoutRegistrationInput, StudentSlotBookingUncheckedCreateWithoutRegistrationInput> | StudentSlotBookingCreateWithoutRegistrationInput[] | StudentSlotBookingUncheckedCreateWithoutRegistrationInput[]
    connectOrCreate?: StudentSlotBookingCreateOrConnectWithoutRegistrationInput | StudentSlotBookingCreateOrConnectWithoutRegistrationInput[]
    upsert?: StudentSlotBookingUpsertWithWhereUniqueWithoutRegistrationInput | StudentSlotBookingUpsertWithWhereUniqueWithoutRegistrationInput[]
    createMany?: StudentSlotBookingCreateManyRegistrationInputEnvelope
    set?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
    disconnect?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
    delete?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
    connect?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
    update?: StudentSlotBookingUpdateWithWhereUniqueWithoutRegistrationInput | StudentSlotBookingUpdateWithWhereUniqueWithoutRegistrationInput[]
    updateMany?: StudentSlotBookingUpdateManyWithWhereWithoutRegistrationInput | StudentSlotBookingUpdateManyWithWhereWithoutRegistrationInput[]
    deleteMany?: StudentSlotBookingScalarWhereInput | StudentSlotBookingScalarWhereInput[]
  }

  export type StudentSlotBookingUncheckedUpdateManyWithoutRegistrationNestedInput = {
    create?: XOR<StudentSlotBookingCreateWithoutRegistrationInput, StudentSlotBookingUncheckedCreateWithoutRegistrationInput> | StudentSlotBookingCreateWithoutRegistrationInput[] | StudentSlotBookingUncheckedCreateWithoutRegistrationInput[]
    connectOrCreate?: StudentSlotBookingCreateOrConnectWithoutRegistrationInput | StudentSlotBookingCreateOrConnectWithoutRegistrationInput[]
    upsert?: StudentSlotBookingUpsertWithWhereUniqueWithoutRegistrationInput | StudentSlotBookingUpsertWithWhereUniqueWithoutRegistrationInput[]
    createMany?: StudentSlotBookingCreateManyRegistrationInputEnvelope
    set?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
    disconnect?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
    delete?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
    connect?: StudentSlotBookingWhereUniqueInput | StudentSlotBookingWhereUniqueInput[]
    update?: StudentSlotBookingUpdateWithWhereUniqueWithoutRegistrationInput | StudentSlotBookingUpdateWithWhereUniqueWithoutRegistrationInput[]
    updateMany?: StudentSlotBookingUpdateManyWithWhereWithoutRegistrationInput | StudentSlotBookingUpdateManyWithWhereWithoutRegistrationInput[]
    deleteMany?: StudentSlotBookingScalarWhereInput | StudentSlotBookingScalarWhereInput[]
  }

  export type StudentRegistrationCreateNestedOneWithoutBookingsInput = {
    create?: XOR<StudentRegistrationCreateWithoutBookingsInput, StudentRegistrationUncheckedCreateWithoutBookingsInput>
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutBookingsInput
    connect?: StudentRegistrationWhereUniqueInput
  }

  export type CompanyTimeSlotCreateNestedOneWithoutBookingInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutBookingInput, CompanyTimeSlotUncheckedCreateWithoutBookingInput>
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutBookingInput
    connect?: CompanyTimeSlotWhereUniqueInput
  }

  export type StudentRegistrationUpdateOneRequiredWithoutBookingsNestedInput = {
    create?: XOR<StudentRegistrationCreateWithoutBookingsInput, StudentRegistrationUncheckedCreateWithoutBookingsInput>
    connectOrCreate?: StudentRegistrationCreateOrConnectWithoutBookingsInput
    upsert?: StudentRegistrationUpsertWithoutBookingsInput
    connect?: StudentRegistrationWhereUniqueInput
    update?: XOR<XOR<StudentRegistrationUpdateToOneWithWhereWithoutBookingsInput, StudentRegistrationUpdateWithoutBookingsInput>, StudentRegistrationUncheckedUpdateWithoutBookingsInput>
  }

  export type CompanyTimeSlotUpdateOneRequiredWithoutBookingNestedInput = {
    create?: XOR<CompanyTimeSlotCreateWithoutBookingInput, CompanyTimeSlotUncheckedCreateWithoutBookingInput>
    connectOrCreate?: CompanyTimeSlotCreateOrConnectWithoutBookingInput
    upsert?: CompanyTimeSlotUpsertWithoutBookingInput
    connect?: CompanyTimeSlotWhereUniqueInput
    update?: XOR<XOR<CompanyTimeSlotUpdateToOneWithWhereWithoutBookingInput, CompanyTimeSlotUpdateWithoutBookingInput>, CompanyTimeSlotUncheckedUpdateWithoutBookingInput>
  }

  export type EventCreateNestedOneWithoutHoldsInput = {
    create?: XOR<EventCreateWithoutHoldsInput, EventUncheckedCreateWithoutHoldsInput>
    connectOrCreate?: EventCreateOrConnectWithoutHoldsInput
    connect?: EventWhereUniqueInput
  }

  export type CompanyCreateNestedOneWithoutHoldsInput = {
    create?: XOR<CompanyCreateWithoutHoldsInput, CompanyUncheckedCreateWithoutHoldsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutHoldsInput
    connect?: CompanyWhereUniqueInput
  }

  export type EnumSponsorshipTierFieldUpdateOperationsInput = {
    set?: $Enums.SponsorshipTier
  }

  export type EnumHoldStatusFieldUpdateOperationsInput = {
    set?: $Enums.HoldStatus
  }

  export type EventUpdateOneRequiredWithoutHoldsNestedInput = {
    create?: XOR<EventCreateWithoutHoldsInput, EventUncheckedCreateWithoutHoldsInput>
    connectOrCreate?: EventCreateOrConnectWithoutHoldsInput
    upsert?: EventUpsertWithoutHoldsInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutHoldsInput, EventUpdateWithoutHoldsInput>, EventUncheckedUpdateWithoutHoldsInput>
  }

  export type CompanyUpdateOneRequiredWithoutHoldsNestedInput = {
    create?: XOR<CompanyCreateWithoutHoldsInput, CompanyUncheckedCreateWithoutHoldsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutHoldsInput
    upsert?: CompanyUpsertWithoutHoldsInput
    connect?: CompanyWhereUniqueInput
    update?: XOR<XOR<CompanyUpdateToOneWithWhereWithoutHoldsInput, CompanyUpdateWithoutHoldsInput>, CompanyUncheckedUpdateWithoutHoldsInput>
  }

  export type EventCreateNestedOneWithoutSponsorshipsInput = {
    create?: XOR<EventCreateWithoutSponsorshipsInput, EventUncheckedCreateWithoutSponsorshipsInput>
    connectOrCreate?: EventCreateOrConnectWithoutSponsorshipsInput
    connect?: EventWhereUniqueInput
  }

  export type CompanyCreateNestedOneWithoutSponsorshipsInput = {
    create?: XOR<CompanyCreateWithoutSponsorshipsInput, CompanyUncheckedCreateWithoutSponsorshipsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutSponsorshipsInput
    connect?: CompanyWhereUniqueInput
  }

  export type EventUpdateOneRequiredWithoutSponsorshipsNestedInput = {
    create?: XOR<EventCreateWithoutSponsorshipsInput, EventUncheckedCreateWithoutSponsorshipsInput>
    connectOrCreate?: EventCreateOrConnectWithoutSponsorshipsInput
    upsert?: EventUpsertWithoutSponsorshipsInput
    connect?: EventWhereUniqueInput
    update?: XOR<XOR<EventUpdateToOneWithWhereWithoutSponsorshipsInput, EventUpdateWithoutSponsorshipsInput>, EventUncheckedUpdateWithoutSponsorshipsInput>
  }

  export type CompanyUpdateOneRequiredWithoutSponsorshipsNestedInput = {
    create?: XOR<CompanyCreateWithoutSponsorshipsInput, CompanyUncheckedCreateWithoutSponsorshipsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutSponsorshipsInput
    upsert?: CompanyUpsertWithoutSponsorshipsInput
    connect?: CompanyWhereUniqueInput
    update?: XOR<XOR<CompanyUpdateToOneWithWhereWithoutSponsorshipsInput, CompanyUpdateWithoutSponsorshipsInput>, CompanyUncheckedUpdateWithoutSponsorshipsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedEnumEmployerApprovalStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EmployerApprovalStatus | EnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EmployerApprovalStatus[] | ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmployerApprovalStatus[] | ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEmployerApprovalStatusFilter<$PrismaModel> | $Enums.EmployerApprovalStatus
  }

  export type NestedEnumEmployerApprovalStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmployerApprovalStatus | EnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EmployerApprovalStatus[] | ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmployerApprovalStatus[] | ListEnumEmployerApprovalStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEmployerApprovalStatusWithAggregatesFilter<$PrismaModel> | $Enums.EmployerApprovalStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmployerApprovalStatusFilter<$PrismaModel>
    _max?: NestedEnumEmployerApprovalStatusFilter<$PrismaModel>
  }

  export type NestedEnumStudentRegistrationModeFilter<$PrismaModel = never> = {
    equals?: $Enums.StudentRegistrationMode | EnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    in?: $Enums.StudentRegistrationMode[] | ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    notIn?: $Enums.StudentRegistrationMode[] | ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    not?: NestedEnumStudentRegistrationModeFilter<$PrismaModel> | $Enums.StudentRegistrationMode
  }

  export type NestedEnumStudentRegistrationModeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StudentRegistrationMode | EnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    in?: $Enums.StudentRegistrationMode[] | ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    notIn?: $Enums.StudentRegistrationMode[] | ListEnumStudentRegistrationModeFieldRefInput<$PrismaModel>
    not?: NestedEnumStudentRegistrationModeWithAggregatesFilter<$PrismaModel> | $Enums.StudentRegistrationMode
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStudentRegistrationModeFilter<$PrismaModel>
    _max?: NestedEnumStudentRegistrationModeFilter<$PrismaModel>
  }

  export type NestedEnumCompanySlotKindFilter<$PrismaModel = never> = {
    equals?: $Enums.CompanySlotKind | EnumCompanySlotKindFieldRefInput<$PrismaModel>
    in?: $Enums.CompanySlotKind[] | ListEnumCompanySlotKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.CompanySlotKind[] | ListEnumCompanySlotKindFieldRefInput<$PrismaModel>
    not?: NestedEnumCompanySlotKindFilter<$PrismaModel> | $Enums.CompanySlotKind
  }

  export type NestedEnumCompanySlotKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CompanySlotKind | EnumCompanySlotKindFieldRefInput<$PrismaModel>
    in?: $Enums.CompanySlotKind[] | ListEnumCompanySlotKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.CompanySlotKind[] | ListEnumCompanySlotKindFieldRefInput<$PrismaModel>
    not?: NestedEnumCompanySlotKindWithAggregatesFilter<$PrismaModel> | $Enums.CompanySlotKind
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCompanySlotKindFilter<$PrismaModel>
    _max?: NestedEnumCompanySlotKindFilter<$PrismaModel>
  }

  export type NestedEnumSponsorshipTierFilter<$PrismaModel = never> = {
    equals?: $Enums.SponsorshipTier | EnumSponsorshipTierFieldRefInput<$PrismaModel>
    in?: $Enums.SponsorshipTier[] | ListEnumSponsorshipTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.SponsorshipTier[] | ListEnumSponsorshipTierFieldRefInput<$PrismaModel>
    not?: NestedEnumSponsorshipTierFilter<$PrismaModel> | $Enums.SponsorshipTier
  }

  export type NestedEnumHoldStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.HoldStatus | EnumHoldStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HoldStatus[] | ListEnumHoldStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HoldStatus[] | ListEnumHoldStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHoldStatusFilter<$PrismaModel> | $Enums.HoldStatus
  }

  export type NestedEnumSponsorshipTierWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SponsorshipTier | EnumSponsorshipTierFieldRefInput<$PrismaModel>
    in?: $Enums.SponsorshipTier[] | ListEnumSponsorshipTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.SponsorshipTier[] | ListEnumSponsorshipTierFieldRefInput<$PrismaModel>
    not?: NestedEnumSponsorshipTierWithAggregatesFilter<$PrismaModel> | $Enums.SponsorshipTier
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSponsorshipTierFilter<$PrismaModel>
    _max?: NestedEnumSponsorshipTierFilter<$PrismaModel>
  }

  export type NestedEnumHoldStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HoldStatus | EnumHoldStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HoldStatus[] | ListEnumHoldStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HoldStatus[] | ListEnumHoldStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHoldStatusWithAggregatesFilter<$PrismaModel> | $Enums.HoldStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumHoldStatusFilter<$PrismaModel>
    _max?: NestedEnumHoldStatusFilter<$PrismaModel>
  }

  export type UserCreateWithoutPostsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    student?: StudentProfileCreateNestedOneWithoutUserInput
    employer?: EmployerProfileCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPostsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    student?: StudentProfileUncheckedCreateNestedOneWithoutUserInput
    employer?: EmployerProfileUncheckedCreateNestedOneWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPostsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
  }

  export type UserUpsertWithoutPostsInput = {
    update: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPostsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
  }

  export type UserUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    student?: StudentProfileUpdateOneWithoutUserNestedInput
    employer?: EmployerProfileUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    student?: StudentProfileUncheckedUpdateOneWithoutUserNestedInput
    employer?: EmployerProfileUncheckedUpdateOneWithoutUserNestedInput
  }

  export type UserCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    sessions?: SessionCreateNestedManyWithoutUserInput
    student?: StudentProfileCreateNestedOneWithoutUserInput
    employer?: EmployerProfileCreateNestedOneWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    student?: StudentProfileUncheckedCreateNestedOneWithoutUserInput
    employer?: EmployerProfileUncheckedCreateNestedOneWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
  }

  export type UserUpsertWithoutAccountsInput = {
    update: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    sessions?: SessionUpdateManyWithoutUserNestedInput
    student?: StudentProfileUpdateOneWithoutUserNestedInput
    employer?: EmployerProfileUpdateOneWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    student?: StudentProfileUncheckedUpdateOneWithoutUserNestedInput
    employer?: EmployerProfileUncheckedUpdateOneWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type UserCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountCreateNestedManyWithoutUserInput
    student?: StudentProfileCreateNestedOneWithoutUserInput
    employer?: EmployerProfileCreateNestedOneWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    student?: StudentProfileUncheckedCreateNestedOneWithoutUserInput
    employer?: EmployerProfileUncheckedCreateNestedOneWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
  }

  export type UserUpsertWithoutSessionsInput = {
    update: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUpdateManyWithoutUserNestedInput
    student?: StudentProfileUpdateOneWithoutUserNestedInput
    employer?: EmployerProfileUpdateOneWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    student?: StudentProfileUncheckedUpdateOneWithoutUserNestedInput
    employer?: EmployerProfileUncheckedUpdateOneWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type AccountCreateWithoutUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUncheckedCreateWithoutUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountCreateOrConnectWithoutUserInput = {
    where: AccountWhereUniqueInput
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountCreateManyUserInputEnvelope = {
    data: AccountCreateManyUserInput | AccountCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SessionCreateWithoutUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type SessionUncheckedCreateWithoutUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type SessionCreateOrConnectWithoutUserInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionCreateManyUserInputEnvelope = {
    data: SessionCreateManyUserInput | SessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type StudentProfileCreateWithoutUserInput = {
    id?: string
    fullName: string
    gradYear?: number | null
    major?: string | null
    registrations?: StudentRegistrationCreateNestedManyWithoutStudentInput
  }

  export type StudentProfileUncheckedCreateWithoutUserInput = {
    id?: string
    fullName: string
    gradYear?: number | null
    major?: string | null
    registrations?: StudentRegistrationUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentProfileCreateOrConnectWithoutUserInput = {
    where: StudentProfileWhereUniqueInput
    create: XOR<StudentProfileCreateWithoutUserInput, StudentProfileUncheckedCreateWithoutUserInput>
  }

  export type EmployerProfileCreateWithoutUserInput = {
    id?: string
    phone?: string | null
    contactEmail?: string | null
    representative1: string
    representative2?: string | null
    representative3?: string | null
    representative4?: string | null
    seekingMajors?: EmployerProfileCreateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileCreateseekingForInput | string[]
    company: CompanyCreateNestedOneWithoutEmployersInput
  }

  export type EmployerProfileUncheckedCreateWithoutUserInput = {
    id?: string
    companyId: string
    phone?: string | null
    contactEmail?: string | null
    representative1: string
    representative2?: string | null
    representative3?: string | null
    representative4?: string | null
    seekingMajors?: EmployerProfileCreateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileCreateseekingForInput | string[]
  }

  export type EmployerProfileCreateOrConnectWithoutUserInput = {
    where: EmployerProfileWhereUniqueInput
    create: XOR<EmployerProfileCreateWithoutUserInput, EmployerProfileUncheckedCreateWithoutUserInput>
  }

  export type PostCreateWithoutCreatedByInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PostUncheckedCreateWithoutCreatedByInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PostCreateOrConnectWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput>
  }

  export type PostCreateManyCreatedByInputEnvelope = {
    data: PostCreateManyCreatedByInput | PostCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type AccountUpsertWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    update: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountUpdateWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    data: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
  }

  export type AccountUpdateManyWithWhereWithoutUserInput = {
    where: AccountScalarWhereInput
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyWithoutUserInput>
  }

  export type AccountScalarWhereInput = {
    AND?: AccountScalarWhereInput | AccountScalarWhereInput[]
    OR?: AccountScalarWhereInput[]
    NOT?: AccountScalarWhereInput | AccountScalarWhereInput[]
    id?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
  }

  export type SessionUpsertWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
  }

  export type SessionUpdateManyWithWhereWithoutUserInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutUserInput>
  }

  export type SessionScalarWhereInput = {
    AND?: SessionScalarWhereInput | SessionScalarWhereInput[]
    OR?: SessionScalarWhereInput[]
    NOT?: SessionScalarWhereInput | SessionScalarWhereInput[]
    id?: StringFilter<"Session"> | string
    sessionToken?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
  }

  export type StudentProfileUpsertWithoutUserInput = {
    update: XOR<StudentProfileUpdateWithoutUserInput, StudentProfileUncheckedUpdateWithoutUserInput>
    create: XOR<StudentProfileCreateWithoutUserInput, StudentProfileUncheckedCreateWithoutUserInput>
    where?: StudentProfileWhereInput
  }

  export type StudentProfileUpdateToOneWithWhereWithoutUserInput = {
    where?: StudentProfileWhereInput
    data: XOR<StudentProfileUpdateWithoutUserInput, StudentProfileUncheckedUpdateWithoutUserInput>
  }

  export type StudentProfileUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    gradYear?: NullableIntFieldUpdateOperationsInput | number | null
    major?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: StudentRegistrationUpdateManyWithoutStudentNestedInput
  }

  export type StudentProfileUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    gradYear?: NullableIntFieldUpdateOperationsInput | number | null
    major?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: StudentRegistrationUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type EmployerProfileUpsertWithoutUserInput = {
    update: XOR<EmployerProfileUpdateWithoutUserInput, EmployerProfileUncheckedUpdateWithoutUserInput>
    create: XOR<EmployerProfileCreateWithoutUserInput, EmployerProfileUncheckedCreateWithoutUserInput>
    where?: EmployerProfileWhereInput
  }

  export type EmployerProfileUpdateToOneWithWhereWithoutUserInput = {
    where?: EmployerProfileWhereInput
    data: XOR<EmployerProfileUpdateWithoutUserInput, EmployerProfileUncheckedUpdateWithoutUserInput>
  }

  export type EmployerProfileUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
    company?: CompanyUpdateOneRequiredWithoutEmployersNestedInput
  }

  export type EmployerProfileUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
  }

  export type PostUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    update: XOR<PostUpdateWithoutCreatedByInput, PostUncheckedUpdateWithoutCreatedByInput>
    create: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput>
  }

  export type PostUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    data: XOR<PostUpdateWithoutCreatedByInput, PostUncheckedUpdateWithoutCreatedByInput>
  }

  export type PostUpdateManyWithWhereWithoutCreatedByInput = {
    where: PostScalarWhereInput
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type PostScalarWhereInput = {
    AND?: PostScalarWhereInput | PostScalarWhereInput[]
    OR?: PostScalarWhereInput[]
    NOT?: PostScalarWhereInput | PostScalarWhereInput[]
    id?: IntFilter<"Post"> | number
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
  }

  export type UserCreateWithoutStudentInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    employer?: EmployerProfileCreateNestedOneWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutStudentInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    employer?: EmployerProfileUncheckedCreateNestedOneWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutStudentInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutStudentInput, UserUncheckedCreateWithoutStudentInput>
  }

  export type StudentRegistrationCreateWithoutStudentInput = {
    id?: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
    event: EventCreateNestedOneWithoutRegistrationsInput
    bookings?: StudentSlotBookingCreateNestedManyWithoutRegistrationInput
  }

  export type StudentRegistrationUncheckedCreateWithoutStudentInput = {
    id?: string
    eventId: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
    bookings?: StudentSlotBookingUncheckedCreateNestedManyWithoutRegistrationInput
  }

  export type StudentRegistrationCreateOrConnectWithoutStudentInput = {
    where: StudentRegistrationWhereUniqueInput
    create: XOR<StudentRegistrationCreateWithoutStudentInput, StudentRegistrationUncheckedCreateWithoutStudentInput>
  }

  export type StudentRegistrationCreateManyStudentInputEnvelope = {
    data: StudentRegistrationCreateManyStudentInput | StudentRegistrationCreateManyStudentInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutStudentInput = {
    update: XOR<UserUpdateWithoutStudentInput, UserUncheckedUpdateWithoutStudentInput>
    create: XOR<UserCreateWithoutStudentInput, UserUncheckedCreateWithoutStudentInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutStudentInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutStudentInput, UserUncheckedUpdateWithoutStudentInput>
  }

  export type UserUpdateWithoutStudentInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    employer?: EmployerProfileUpdateOneWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutStudentInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    employer?: EmployerProfileUncheckedUpdateOneWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type StudentRegistrationUpsertWithWhereUniqueWithoutStudentInput = {
    where: StudentRegistrationWhereUniqueInput
    update: XOR<StudentRegistrationUpdateWithoutStudentInput, StudentRegistrationUncheckedUpdateWithoutStudentInput>
    create: XOR<StudentRegistrationCreateWithoutStudentInput, StudentRegistrationUncheckedCreateWithoutStudentInput>
  }

  export type StudentRegistrationUpdateWithWhereUniqueWithoutStudentInput = {
    where: StudentRegistrationWhereUniqueInput
    data: XOR<StudentRegistrationUpdateWithoutStudentInput, StudentRegistrationUncheckedUpdateWithoutStudentInput>
  }

  export type StudentRegistrationUpdateManyWithWhereWithoutStudentInput = {
    where: StudentRegistrationScalarWhereInput
    data: XOR<StudentRegistrationUpdateManyMutationInput, StudentRegistrationUncheckedUpdateManyWithoutStudentInput>
  }

  export type StudentRegistrationScalarWhereInput = {
    AND?: StudentRegistrationScalarWhereInput | StudentRegistrationScalarWhereInput[]
    OR?: StudentRegistrationScalarWhereInput[]
    NOT?: StudentRegistrationScalarWhereInput | StudentRegistrationScalarWhereInput[]
    id?: StringFilter<"StudentRegistration"> | string
    eventId?: StringFilter<"StudentRegistration"> | string
    studentId?: StringFilter<"StudentRegistration"> | string
    resumeObjectKey?: StringNullableFilter<"StudentRegistration"> | string | null
    resumeFileName?: StringNullableFilter<"StudentRegistration"> | string | null
    createdAt?: DateTimeFilter<"StudentRegistration"> | Date | string
  }

  export type UserCreateWithoutEmployerInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    student?: StudentProfileCreateNestedOneWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutEmployerInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    passwordHash?: string | null
    role?: $Enums.Role
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    student?: StudentProfileUncheckedCreateNestedOneWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutEmployerInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutEmployerInput, UserUncheckedCreateWithoutEmployerInput>
  }

  export type CompanyCreateWithoutEmployersInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    timeSlots?: CompanyTimeSlotCreateNestedManyWithoutCompanyInput
    holds?: SponsorshipHoldCreateNestedManyWithoutCompanyInput
    sponsorships?: SponsorshipCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateWithoutEmployersInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    timeSlots?: CompanyTimeSlotUncheckedCreateNestedManyWithoutCompanyInput
    holds?: SponsorshipHoldUncheckedCreateNestedManyWithoutCompanyInput
    sponsorships?: SponsorshipUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyCreateOrConnectWithoutEmployersInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutEmployersInput, CompanyUncheckedCreateWithoutEmployersInput>
  }

  export type UserUpsertWithoutEmployerInput = {
    update: XOR<UserUpdateWithoutEmployerInput, UserUncheckedUpdateWithoutEmployerInput>
    create: XOR<UserCreateWithoutEmployerInput, UserUncheckedCreateWithoutEmployerInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutEmployerInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutEmployerInput, UserUncheckedUpdateWithoutEmployerInput>
  }

  export type UserUpdateWithoutEmployerInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    student?: StudentProfileUpdateOneWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutEmployerInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    student?: StudentProfileUncheckedUpdateOneWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type CompanyUpsertWithoutEmployersInput = {
    update: XOR<CompanyUpdateWithoutEmployersInput, CompanyUncheckedUpdateWithoutEmployersInput>
    create: XOR<CompanyCreateWithoutEmployersInput, CompanyUncheckedCreateWithoutEmployersInput>
    where?: CompanyWhereInput
  }

  export type CompanyUpdateToOneWithWhereWithoutEmployersInput = {
    where?: CompanyWhereInput
    data: XOR<CompanyUpdateWithoutEmployersInput, CompanyUncheckedUpdateWithoutEmployersInput>
  }

  export type CompanyUpdateWithoutEmployersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    timeSlots?: CompanyTimeSlotUpdateManyWithoutCompanyNestedInput
    holds?: SponsorshipHoldUpdateManyWithoutCompanyNestedInput
    sponsorships?: SponsorshipUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateWithoutEmployersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    timeSlots?: CompanyTimeSlotUncheckedUpdateManyWithoutCompanyNestedInput
    holds?: SponsorshipHoldUncheckedUpdateManyWithoutCompanyNestedInput
    sponsorships?: SponsorshipUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type EmployerProfileCreateWithoutCompanyInput = {
    id?: string
    phone?: string | null
    contactEmail?: string | null
    representative1: string
    representative2?: string | null
    representative3?: string | null
    representative4?: string | null
    seekingMajors?: EmployerProfileCreateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileCreateseekingForInput | string[]
    user: UserCreateNestedOneWithoutEmployerInput
  }

  export type EmployerProfileUncheckedCreateWithoutCompanyInput = {
    id?: string
    userId: string
    phone?: string | null
    contactEmail?: string | null
    representative1: string
    representative2?: string | null
    representative3?: string | null
    representative4?: string | null
    seekingMajors?: EmployerProfileCreateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileCreateseekingForInput | string[]
  }

  export type EmployerProfileCreateOrConnectWithoutCompanyInput = {
    where: EmployerProfileWhereUniqueInput
    create: XOR<EmployerProfileCreateWithoutCompanyInput, EmployerProfileUncheckedCreateWithoutCompanyInput>
  }

  export type EmployerProfileCreateManyCompanyInputEnvelope = {
    data: EmployerProfileCreateManyCompanyInput | EmployerProfileCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type CompanyTimeSlotCreateWithoutCompanyInput = {
    id?: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
    event: EventCreateNestedOneWithoutTimeSlotsInput
    booking?: StudentSlotBookingCreateNestedOneWithoutSlotInput
  }

  export type CompanyTimeSlotUncheckedCreateWithoutCompanyInput = {
    id?: string
    eventId: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
    booking?: StudentSlotBookingUncheckedCreateNestedOneWithoutSlotInput
  }

  export type CompanyTimeSlotCreateOrConnectWithoutCompanyInput = {
    where: CompanyTimeSlotWhereUniqueInput
    create: XOR<CompanyTimeSlotCreateWithoutCompanyInput, CompanyTimeSlotUncheckedCreateWithoutCompanyInput>
  }

  export type CompanyTimeSlotCreateManyCompanyInputEnvelope = {
    data: CompanyTimeSlotCreateManyCompanyInput | CompanyTimeSlotCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type SponsorshipHoldCreateWithoutCompanyInput = {
    id?: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
    event: EventCreateNestedOneWithoutHoldsInput
  }

  export type SponsorshipHoldUncheckedCreateWithoutCompanyInput = {
    id?: string
    eventId: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
  }

  export type SponsorshipHoldCreateOrConnectWithoutCompanyInput = {
    where: SponsorshipHoldWhereUniqueInput
    create: XOR<SponsorshipHoldCreateWithoutCompanyInput, SponsorshipHoldUncheckedCreateWithoutCompanyInput>
  }

  export type SponsorshipHoldCreateManyCompanyInputEnvelope = {
    data: SponsorshipHoldCreateManyCompanyInput | SponsorshipHoldCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type SponsorshipCreateWithoutCompanyInput = {
    id?: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
    event: EventCreateNestedOneWithoutSponsorshipsInput
  }

  export type SponsorshipUncheckedCreateWithoutCompanyInput = {
    id?: string
    eventId: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
  }

  export type SponsorshipCreateOrConnectWithoutCompanyInput = {
    where: SponsorshipWhereUniqueInput
    create: XOR<SponsorshipCreateWithoutCompanyInput, SponsorshipUncheckedCreateWithoutCompanyInput>
  }

  export type SponsorshipCreateManyCompanyInputEnvelope = {
    data: SponsorshipCreateManyCompanyInput | SponsorshipCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type EmployerProfileUpsertWithWhereUniqueWithoutCompanyInput = {
    where: EmployerProfileWhereUniqueInput
    update: XOR<EmployerProfileUpdateWithoutCompanyInput, EmployerProfileUncheckedUpdateWithoutCompanyInput>
    create: XOR<EmployerProfileCreateWithoutCompanyInput, EmployerProfileUncheckedCreateWithoutCompanyInput>
  }

  export type EmployerProfileUpdateWithWhereUniqueWithoutCompanyInput = {
    where: EmployerProfileWhereUniqueInput
    data: XOR<EmployerProfileUpdateWithoutCompanyInput, EmployerProfileUncheckedUpdateWithoutCompanyInput>
  }

  export type EmployerProfileUpdateManyWithWhereWithoutCompanyInput = {
    where: EmployerProfileScalarWhereInput
    data: XOR<EmployerProfileUpdateManyMutationInput, EmployerProfileUncheckedUpdateManyWithoutCompanyInput>
  }

  export type EmployerProfileScalarWhereInput = {
    AND?: EmployerProfileScalarWhereInput | EmployerProfileScalarWhereInput[]
    OR?: EmployerProfileScalarWhereInput[]
    NOT?: EmployerProfileScalarWhereInput | EmployerProfileScalarWhereInput[]
    id?: StringFilter<"EmployerProfile"> | string
    userId?: StringFilter<"EmployerProfile"> | string
    companyId?: StringFilter<"EmployerProfile"> | string
    phone?: StringNullableFilter<"EmployerProfile"> | string | null
    contactEmail?: StringNullableFilter<"EmployerProfile"> | string | null
    representative1?: StringFilter<"EmployerProfile"> | string
    representative2?: StringNullableFilter<"EmployerProfile"> | string | null
    representative3?: StringNullableFilter<"EmployerProfile"> | string | null
    representative4?: StringNullableFilter<"EmployerProfile"> | string | null
    seekingMajors?: StringNullableListFilter<"EmployerProfile">
    seekingFor?: StringNullableListFilter<"EmployerProfile">
  }

  export type CompanyTimeSlotUpsertWithWhereUniqueWithoutCompanyInput = {
    where: CompanyTimeSlotWhereUniqueInput
    update: XOR<CompanyTimeSlotUpdateWithoutCompanyInput, CompanyTimeSlotUncheckedUpdateWithoutCompanyInput>
    create: XOR<CompanyTimeSlotCreateWithoutCompanyInput, CompanyTimeSlotUncheckedCreateWithoutCompanyInput>
  }

  export type CompanyTimeSlotUpdateWithWhereUniqueWithoutCompanyInput = {
    where: CompanyTimeSlotWhereUniqueInput
    data: XOR<CompanyTimeSlotUpdateWithoutCompanyInput, CompanyTimeSlotUncheckedUpdateWithoutCompanyInput>
  }

  export type CompanyTimeSlotUpdateManyWithWhereWithoutCompanyInput = {
    where: CompanyTimeSlotScalarWhereInput
    data: XOR<CompanyTimeSlotUpdateManyMutationInput, CompanyTimeSlotUncheckedUpdateManyWithoutCompanyInput>
  }

  export type CompanyTimeSlotScalarWhereInput = {
    AND?: CompanyTimeSlotScalarWhereInput | CompanyTimeSlotScalarWhereInput[]
    OR?: CompanyTimeSlotScalarWhereInput[]
    NOT?: CompanyTimeSlotScalarWhereInput | CompanyTimeSlotScalarWhereInput[]
    id?: StringFilter<"CompanyTimeSlot"> | string
    eventId?: StringFilter<"CompanyTimeSlot"> | string
    companyId?: StringFilter<"CompanyTimeSlot"> | string
    tableNumber?: IntFilter<"CompanyTimeSlot"> | number
    label?: StringFilter<"CompanyTimeSlot"> | string
    startsAt?: DateTimeFilter<"CompanyTimeSlot"> | Date | string
    endsAt?: DateTimeFilter<"CompanyTimeSlot"> | Date | string
    slotKind?: EnumCompanySlotKindFilter<"CompanyTimeSlot"> | $Enums.CompanySlotKind
    adminBlockReason?: StringNullableFilter<"CompanyTimeSlot"> | string | null
  }

  export type SponsorshipHoldUpsertWithWhereUniqueWithoutCompanyInput = {
    where: SponsorshipHoldWhereUniqueInput
    update: XOR<SponsorshipHoldUpdateWithoutCompanyInput, SponsorshipHoldUncheckedUpdateWithoutCompanyInput>
    create: XOR<SponsorshipHoldCreateWithoutCompanyInput, SponsorshipHoldUncheckedCreateWithoutCompanyInput>
  }

  export type SponsorshipHoldUpdateWithWhereUniqueWithoutCompanyInput = {
    where: SponsorshipHoldWhereUniqueInput
    data: XOR<SponsorshipHoldUpdateWithoutCompanyInput, SponsorshipHoldUncheckedUpdateWithoutCompanyInput>
  }

  export type SponsorshipHoldUpdateManyWithWhereWithoutCompanyInput = {
    where: SponsorshipHoldScalarWhereInput
    data: XOR<SponsorshipHoldUpdateManyMutationInput, SponsorshipHoldUncheckedUpdateManyWithoutCompanyInput>
  }

  export type SponsorshipHoldScalarWhereInput = {
    AND?: SponsorshipHoldScalarWhereInput | SponsorshipHoldScalarWhereInput[]
    OR?: SponsorshipHoldScalarWhereInput[]
    NOT?: SponsorshipHoldScalarWhereInput | SponsorshipHoldScalarWhereInput[]
    id?: StringFilter<"SponsorshipHold"> | string
    eventId?: StringFilter<"SponsorshipHold"> | string
    companyId?: StringFilter<"SponsorshipHold"> | string
    tier?: EnumSponsorshipTierFilter<"SponsorshipHold"> | $Enums.SponsorshipTier
    tables?: IntFilter<"SponsorshipHold"> | number
    expiresAt?: DateTimeFilter<"SponsorshipHold"> | Date | string
    status?: EnumHoldStatusFilter<"SponsorshipHold"> | $Enums.HoldStatus
  }

  export type SponsorshipUpsertWithWhereUniqueWithoutCompanyInput = {
    where: SponsorshipWhereUniqueInput
    update: XOR<SponsorshipUpdateWithoutCompanyInput, SponsorshipUncheckedUpdateWithoutCompanyInput>
    create: XOR<SponsorshipCreateWithoutCompanyInput, SponsorshipUncheckedCreateWithoutCompanyInput>
  }

  export type SponsorshipUpdateWithWhereUniqueWithoutCompanyInput = {
    where: SponsorshipWhereUniqueInput
    data: XOR<SponsorshipUpdateWithoutCompanyInput, SponsorshipUncheckedUpdateWithoutCompanyInput>
  }

  export type SponsorshipUpdateManyWithWhereWithoutCompanyInput = {
    where: SponsorshipScalarWhereInput
    data: XOR<SponsorshipUpdateManyMutationInput, SponsorshipUncheckedUpdateManyWithoutCompanyInput>
  }

  export type SponsorshipScalarWhereInput = {
    AND?: SponsorshipScalarWhereInput | SponsorshipScalarWhereInput[]
    OR?: SponsorshipScalarWhereInput[]
    NOT?: SponsorshipScalarWhereInput | SponsorshipScalarWhereInput[]
    id?: StringFilter<"Sponsorship"> | string
    eventId?: StringFilter<"Sponsorship"> | string
    companyId?: StringFilter<"Sponsorship"> | string
    tier?: EnumSponsorshipTierFilter<"Sponsorship"> | $Enums.SponsorshipTier
    tables?: IntFilter<"Sponsorship"> | number
    squarePaymentId?: StringNullableFilter<"Sponsorship"> | string | null
    paidAt?: DateTimeNullableFilter<"Sponsorship"> | Date | string | null
  }

  export type CompanyTimeSlotCreateWithoutEventInput = {
    id?: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
    company: CompanyCreateNestedOneWithoutTimeSlotsInput
    booking?: StudentSlotBookingCreateNestedOneWithoutSlotInput
  }

  export type CompanyTimeSlotUncheckedCreateWithoutEventInput = {
    id?: string
    companyId: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
    booking?: StudentSlotBookingUncheckedCreateNestedOneWithoutSlotInput
  }

  export type CompanyTimeSlotCreateOrConnectWithoutEventInput = {
    where: CompanyTimeSlotWhereUniqueInput
    create: XOR<CompanyTimeSlotCreateWithoutEventInput, CompanyTimeSlotUncheckedCreateWithoutEventInput>
  }

  export type CompanyTimeSlotCreateManyEventInputEnvelope = {
    data: CompanyTimeSlotCreateManyEventInput | CompanyTimeSlotCreateManyEventInput[]
    skipDuplicates?: boolean
  }

  export type StudentRegistrationCreateWithoutEventInput = {
    id?: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
    student: StudentProfileCreateNestedOneWithoutRegistrationsInput
    bookings?: StudentSlotBookingCreateNestedManyWithoutRegistrationInput
  }

  export type StudentRegistrationUncheckedCreateWithoutEventInput = {
    id?: string
    studentId: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
    bookings?: StudentSlotBookingUncheckedCreateNestedManyWithoutRegistrationInput
  }

  export type StudentRegistrationCreateOrConnectWithoutEventInput = {
    where: StudentRegistrationWhereUniqueInput
    create: XOR<StudentRegistrationCreateWithoutEventInput, StudentRegistrationUncheckedCreateWithoutEventInput>
  }

  export type StudentRegistrationCreateManyEventInputEnvelope = {
    data: StudentRegistrationCreateManyEventInput | StudentRegistrationCreateManyEventInput[]
    skipDuplicates?: boolean
  }

  export type SponsorshipHoldCreateWithoutEventInput = {
    id?: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
    company: CompanyCreateNestedOneWithoutHoldsInput
  }

  export type SponsorshipHoldUncheckedCreateWithoutEventInput = {
    id?: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
  }

  export type SponsorshipHoldCreateOrConnectWithoutEventInput = {
    where: SponsorshipHoldWhereUniqueInput
    create: XOR<SponsorshipHoldCreateWithoutEventInput, SponsorshipHoldUncheckedCreateWithoutEventInput>
  }

  export type SponsorshipHoldCreateManyEventInputEnvelope = {
    data: SponsorshipHoldCreateManyEventInput | SponsorshipHoldCreateManyEventInput[]
    skipDuplicates?: boolean
  }

  export type SponsorshipCreateWithoutEventInput = {
    id?: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
    company: CompanyCreateNestedOneWithoutSponsorshipsInput
  }

  export type SponsorshipUncheckedCreateWithoutEventInput = {
    id?: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
  }

  export type SponsorshipCreateOrConnectWithoutEventInput = {
    where: SponsorshipWhereUniqueInput
    create: XOR<SponsorshipCreateWithoutEventInput, SponsorshipUncheckedCreateWithoutEventInput>
  }

  export type SponsorshipCreateManyEventInputEnvelope = {
    data: SponsorshipCreateManyEventInput | SponsorshipCreateManyEventInput[]
    skipDuplicates?: boolean
  }

  export type CompanyTimeSlotUpsertWithWhereUniqueWithoutEventInput = {
    where: CompanyTimeSlotWhereUniqueInput
    update: XOR<CompanyTimeSlotUpdateWithoutEventInput, CompanyTimeSlotUncheckedUpdateWithoutEventInput>
    create: XOR<CompanyTimeSlotCreateWithoutEventInput, CompanyTimeSlotUncheckedCreateWithoutEventInput>
  }

  export type CompanyTimeSlotUpdateWithWhereUniqueWithoutEventInput = {
    where: CompanyTimeSlotWhereUniqueInput
    data: XOR<CompanyTimeSlotUpdateWithoutEventInput, CompanyTimeSlotUncheckedUpdateWithoutEventInput>
  }

  export type CompanyTimeSlotUpdateManyWithWhereWithoutEventInput = {
    where: CompanyTimeSlotScalarWhereInput
    data: XOR<CompanyTimeSlotUpdateManyMutationInput, CompanyTimeSlotUncheckedUpdateManyWithoutEventInput>
  }

  export type StudentRegistrationUpsertWithWhereUniqueWithoutEventInput = {
    where: StudentRegistrationWhereUniqueInput
    update: XOR<StudentRegistrationUpdateWithoutEventInput, StudentRegistrationUncheckedUpdateWithoutEventInput>
    create: XOR<StudentRegistrationCreateWithoutEventInput, StudentRegistrationUncheckedCreateWithoutEventInput>
  }

  export type StudentRegistrationUpdateWithWhereUniqueWithoutEventInput = {
    where: StudentRegistrationWhereUniqueInput
    data: XOR<StudentRegistrationUpdateWithoutEventInput, StudentRegistrationUncheckedUpdateWithoutEventInput>
  }

  export type StudentRegistrationUpdateManyWithWhereWithoutEventInput = {
    where: StudentRegistrationScalarWhereInput
    data: XOR<StudentRegistrationUpdateManyMutationInput, StudentRegistrationUncheckedUpdateManyWithoutEventInput>
  }

  export type SponsorshipHoldUpsertWithWhereUniqueWithoutEventInput = {
    where: SponsorshipHoldWhereUniqueInput
    update: XOR<SponsorshipHoldUpdateWithoutEventInput, SponsorshipHoldUncheckedUpdateWithoutEventInput>
    create: XOR<SponsorshipHoldCreateWithoutEventInput, SponsorshipHoldUncheckedCreateWithoutEventInput>
  }

  export type SponsorshipHoldUpdateWithWhereUniqueWithoutEventInput = {
    where: SponsorshipHoldWhereUniqueInput
    data: XOR<SponsorshipHoldUpdateWithoutEventInput, SponsorshipHoldUncheckedUpdateWithoutEventInput>
  }

  export type SponsorshipHoldUpdateManyWithWhereWithoutEventInput = {
    where: SponsorshipHoldScalarWhereInput
    data: XOR<SponsorshipHoldUpdateManyMutationInput, SponsorshipHoldUncheckedUpdateManyWithoutEventInput>
  }

  export type SponsorshipUpsertWithWhereUniqueWithoutEventInput = {
    where: SponsorshipWhereUniqueInput
    update: XOR<SponsorshipUpdateWithoutEventInput, SponsorshipUncheckedUpdateWithoutEventInput>
    create: XOR<SponsorshipCreateWithoutEventInput, SponsorshipUncheckedCreateWithoutEventInput>
  }

  export type SponsorshipUpdateWithWhereUniqueWithoutEventInput = {
    where: SponsorshipWhereUniqueInput
    data: XOR<SponsorshipUpdateWithoutEventInput, SponsorshipUncheckedUpdateWithoutEventInput>
  }

  export type SponsorshipUpdateManyWithWhereWithoutEventInput = {
    where: SponsorshipScalarWhereInput
    data: XOR<SponsorshipUpdateManyMutationInput, SponsorshipUncheckedUpdateManyWithoutEventInput>
  }

  export type EventCreateWithoutTimeSlotsInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    registrations?: StudentRegistrationCreateNestedManyWithoutEventInput
    holds?: SponsorshipHoldCreateNestedManyWithoutEventInput
    sponsorships?: SponsorshipCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateWithoutTimeSlotsInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    registrations?: StudentRegistrationUncheckedCreateNestedManyWithoutEventInput
    holds?: SponsorshipHoldUncheckedCreateNestedManyWithoutEventInput
    sponsorships?: SponsorshipUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutTimeSlotsInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutTimeSlotsInput, EventUncheckedCreateWithoutTimeSlotsInput>
  }

  export type CompanyCreateWithoutTimeSlotsInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    employers?: EmployerProfileCreateNestedManyWithoutCompanyInput
    holds?: SponsorshipHoldCreateNestedManyWithoutCompanyInput
    sponsorships?: SponsorshipCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateWithoutTimeSlotsInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUncheckedCreateNestedManyWithoutCompanyInput
    holds?: SponsorshipHoldUncheckedCreateNestedManyWithoutCompanyInput
    sponsorships?: SponsorshipUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyCreateOrConnectWithoutTimeSlotsInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutTimeSlotsInput, CompanyUncheckedCreateWithoutTimeSlotsInput>
  }

  export type StudentSlotBookingCreateWithoutSlotInput = {
    id?: string
    createdAt?: Date | string
    registration: StudentRegistrationCreateNestedOneWithoutBookingsInput
  }

  export type StudentSlotBookingUncheckedCreateWithoutSlotInput = {
    id?: string
    registrationId: string
    createdAt?: Date | string
  }

  export type StudentSlotBookingCreateOrConnectWithoutSlotInput = {
    where: StudentSlotBookingWhereUniqueInput
    create: XOR<StudentSlotBookingCreateWithoutSlotInput, StudentSlotBookingUncheckedCreateWithoutSlotInput>
  }

  export type EventUpsertWithoutTimeSlotsInput = {
    update: XOR<EventUpdateWithoutTimeSlotsInput, EventUncheckedUpdateWithoutTimeSlotsInput>
    create: XOR<EventCreateWithoutTimeSlotsInput, EventUncheckedCreateWithoutTimeSlotsInput>
    where?: EventWhereInput
  }

  export type EventUpdateToOneWithWhereWithoutTimeSlotsInput = {
    where?: EventWhereInput
    data: XOR<EventUpdateWithoutTimeSlotsInput, EventUncheckedUpdateWithoutTimeSlotsInput>
  }

  export type EventUpdateWithoutTimeSlotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    registrations?: StudentRegistrationUpdateManyWithoutEventNestedInput
    holds?: SponsorshipHoldUpdateManyWithoutEventNestedInput
    sponsorships?: SponsorshipUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateWithoutTimeSlotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    registrations?: StudentRegistrationUncheckedUpdateManyWithoutEventNestedInput
    holds?: SponsorshipHoldUncheckedUpdateManyWithoutEventNestedInput
    sponsorships?: SponsorshipUncheckedUpdateManyWithoutEventNestedInput
  }

  export type CompanyUpsertWithoutTimeSlotsInput = {
    update: XOR<CompanyUpdateWithoutTimeSlotsInput, CompanyUncheckedUpdateWithoutTimeSlotsInput>
    create: XOR<CompanyCreateWithoutTimeSlotsInput, CompanyUncheckedCreateWithoutTimeSlotsInput>
    where?: CompanyWhereInput
  }

  export type CompanyUpdateToOneWithWhereWithoutTimeSlotsInput = {
    where?: CompanyWhereInput
    data: XOR<CompanyUpdateWithoutTimeSlotsInput, CompanyUncheckedUpdateWithoutTimeSlotsInput>
  }

  export type CompanyUpdateWithoutTimeSlotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUpdateManyWithoutCompanyNestedInput
    holds?: SponsorshipHoldUpdateManyWithoutCompanyNestedInput
    sponsorships?: SponsorshipUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateWithoutTimeSlotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUncheckedUpdateManyWithoutCompanyNestedInput
    holds?: SponsorshipHoldUncheckedUpdateManyWithoutCompanyNestedInput
    sponsorships?: SponsorshipUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type StudentSlotBookingUpsertWithoutSlotInput = {
    update: XOR<StudentSlotBookingUpdateWithoutSlotInput, StudentSlotBookingUncheckedUpdateWithoutSlotInput>
    create: XOR<StudentSlotBookingCreateWithoutSlotInput, StudentSlotBookingUncheckedCreateWithoutSlotInput>
    where?: StudentSlotBookingWhereInput
  }

  export type StudentSlotBookingUpdateToOneWithWhereWithoutSlotInput = {
    where?: StudentSlotBookingWhereInput
    data: XOR<StudentSlotBookingUpdateWithoutSlotInput, StudentSlotBookingUncheckedUpdateWithoutSlotInput>
  }

  export type StudentSlotBookingUpdateWithoutSlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    registration?: StudentRegistrationUpdateOneRequiredWithoutBookingsNestedInput
  }

  export type StudentSlotBookingUncheckedUpdateWithoutSlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    registrationId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventCreateWithoutRegistrationsInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    timeSlots?: CompanyTimeSlotCreateNestedManyWithoutEventInput
    holds?: SponsorshipHoldCreateNestedManyWithoutEventInput
    sponsorships?: SponsorshipCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateWithoutRegistrationsInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    timeSlots?: CompanyTimeSlotUncheckedCreateNestedManyWithoutEventInput
    holds?: SponsorshipHoldUncheckedCreateNestedManyWithoutEventInput
    sponsorships?: SponsorshipUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutRegistrationsInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutRegistrationsInput, EventUncheckedCreateWithoutRegistrationsInput>
  }

  export type StudentProfileCreateWithoutRegistrationsInput = {
    id?: string
    fullName: string
    gradYear?: number | null
    major?: string | null
    user: UserCreateNestedOneWithoutStudentInput
  }

  export type StudentProfileUncheckedCreateWithoutRegistrationsInput = {
    id?: string
    userId: string
    fullName: string
    gradYear?: number | null
    major?: string | null
  }

  export type StudentProfileCreateOrConnectWithoutRegistrationsInput = {
    where: StudentProfileWhereUniqueInput
    create: XOR<StudentProfileCreateWithoutRegistrationsInput, StudentProfileUncheckedCreateWithoutRegistrationsInput>
  }

  export type StudentSlotBookingCreateWithoutRegistrationInput = {
    id?: string
    createdAt?: Date | string
    slot: CompanyTimeSlotCreateNestedOneWithoutBookingInput
  }

  export type StudentSlotBookingUncheckedCreateWithoutRegistrationInput = {
    id?: string
    slotId: string
    createdAt?: Date | string
  }

  export type StudentSlotBookingCreateOrConnectWithoutRegistrationInput = {
    where: StudentSlotBookingWhereUniqueInput
    create: XOR<StudentSlotBookingCreateWithoutRegistrationInput, StudentSlotBookingUncheckedCreateWithoutRegistrationInput>
  }

  export type StudentSlotBookingCreateManyRegistrationInputEnvelope = {
    data: StudentSlotBookingCreateManyRegistrationInput | StudentSlotBookingCreateManyRegistrationInput[]
    skipDuplicates?: boolean
  }

  export type EventUpsertWithoutRegistrationsInput = {
    update: XOR<EventUpdateWithoutRegistrationsInput, EventUncheckedUpdateWithoutRegistrationsInput>
    create: XOR<EventCreateWithoutRegistrationsInput, EventUncheckedCreateWithoutRegistrationsInput>
    where?: EventWhereInput
  }

  export type EventUpdateToOneWithWhereWithoutRegistrationsInput = {
    where?: EventWhereInput
    data: XOR<EventUpdateWithoutRegistrationsInput, EventUncheckedUpdateWithoutRegistrationsInput>
  }

  export type EventUpdateWithoutRegistrationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    timeSlots?: CompanyTimeSlotUpdateManyWithoutEventNestedInput
    holds?: SponsorshipHoldUpdateManyWithoutEventNestedInput
    sponsorships?: SponsorshipUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateWithoutRegistrationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    timeSlots?: CompanyTimeSlotUncheckedUpdateManyWithoutEventNestedInput
    holds?: SponsorshipHoldUncheckedUpdateManyWithoutEventNestedInput
    sponsorships?: SponsorshipUncheckedUpdateManyWithoutEventNestedInput
  }

  export type StudentProfileUpsertWithoutRegistrationsInput = {
    update: XOR<StudentProfileUpdateWithoutRegistrationsInput, StudentProfileUncheckedUpdateWithoutRegistrationsInput>
    create: XOR<StudentProfileCreateWithoutRegistrationsInput, StudentProfileUncheckedCreateWithoutRegistrationsInput>
    where?: StudentProfileWhereInput
  }

  export type StudentProfileUpdateToOneWithWhereWithoutRegistrationsInput = {
    where?: StudentProfileWhereInput
    data: XOR<StudentProfileUpdateWithoutRegistrationsInput, StudentProfileUncheckedUpdateWithoutRegistrationsInput>
  }

  export type StudentProfileUpdateWithoutRegistrationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    gradYear?: NullableIntFieldUpdateOperationsInput | number | null
    major?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutStudentNestedInput
  }

  export type StudentProfileUncheckedUpdateWithoutRegistrationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    gradYear?: NullableIntFieldUpdateOperationsInput | number | null
    major?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StudentSlotBookingUpsertWithWhereUniqueWithoutRegistrationInput = {
    where: StudentSlotBookingWhereUniqueInput
    update: XOR<StudentSlotBookingUpdateWithoutRegistrationInput, StudentSlotBookingUncheckedUpdateWithoutRegistrationInput>
    create: XOR<StudentSlotBookingCreateWithoutRegistrationInput, StudentSlotBookingUncheckedCreateWithoutRegistrationInput>
  }

  export type StudentSlotBookingUpdateWithWhereUniqueWithoutRegistrationInput = {
    where: StudentSlotBookingWhereUniqueInput
    data: XOR<StudentSlotBookingUpdateWithoutRegistrationInput, StudentSlotBookingUncheckedUpdateWithoutRegistrationInput>
  }

  export type StudentSlotBookingUpdateManyWithWhereWithoutRegistrationInput = {
    where: StudentSlotBookingScalarWhereInput
    data: XOR<StudentSlotBookingUpdateManyMutationInput, StudentSlotBookingUncheckedUpdateManyWithoutRegistrationInput>
  }

  export type StudentSlotBookingScalarWhereInput = {
    AND?: StudentSlotBookingScalarWhereInput | StudentSlotBookingScalarWhereInput[]
    OR?: StudentSlotBookingScalarWhereInput[]
    NOT?: StudentSlotBookingScalarWhereInput | StudentSlotBookingScalarWhereInput[]
    id?: StringFilter<"StudentSlotBooking"> | string
    registrationId?: StringFilter<"StudentSlotBooking"> | string
    slotId?: StringFilter<"StudentSlotBooking"> | string
    createdAt?: DateTimeFilter<"StudentSlotBooking"> | Date | string
  }

  export type StudentRegistrationCreateWithoutBookingsInput = {
    id?: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
    event: EventCreateNestedOneWithoutRegistrationsInput
    student: StudentProfileCreateNestedOneWithoutRegistrationsInput
  }

  export type StudentRegistrationUncheckedCreateWithoutBookingsInput = {
    id?: string
    eventId: string
    studentId: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
  }

  export type StudentRegistrationCreateOrConnectWithoutBookingsInput = {
    where: StudentRegistrationWhereUniqueInput
    create: XOR<StudentRegistrationCreateWithoutBookingsInput, StudentRegistrationUncheckedCreateWithoutBookingsInput>
  }

  export type CompanyTimeSlotCreateWithoutBookingInput = {
    id?: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
    event: EventCreateNestedOneWithoutTimeSlotsInput
    company: CompanyCreateNestedOneWithoutTimeSlotsInput
  }

  export type CompanyTimeSlotUncheckedCreateWithoutBookingInput = {
    id?: string
    eventId: string
    companyId: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
  }

  export type CompanyTimeSlotCreateOrConnectWithoutBookingInput = {
    where: CompanyTimeSlotWhereUniqueInput
    create: XOR<CompanyTimeSlotCreateWithoutBookingInput, CompanyTimeSlotUncheckedCreateWithoutBookingInput>
  }

  export type StudentRegistrationUpsertWithoutBookingsInput = {
    update: XOR<StudentRegistrationUpdateWithoutBookingsInput, StudentRegistrationUncheckedUpdateWithoutBookingsInput>
    create: XOR<StudentRegistrationCreateWithoutBookingsInput, StudentRegistrationUncheckedCreateWithoutBookingsInput>
    where?: StudentRegistrationWhereInput
  }

  export type StudentRegistrationUpdateToOneWithWhereWithoutBookingsInput = {
    where?: StudentRegistrationWhereInput
    data: XOR<StudentRegistrationUpdateWithoutBookingsInput, StudentRegistrationUncheckedUpdateWithoutBookingsInput>
  }

  export type StudentRegistrationUpdateWithoutBookingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRegistrationsNestedInput
    student?: StudentProfileUpdateOneRequiredWithoutRegistrationsNestedInput
  }

  export type StudentRegistrationUncheckedUpdateWithoutBookingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyTimeSlotUpsertWithoutBookingInput = {
    update: XOR<CompanyTimeSlotUpdateWithoutBookingInput, CompanyTimeSlotUncheckedUpdateWithoutBookingInput>
    create: XOR<CompanyTimeSlotCreateWithoutBookingInput, CompanyTimeSlotUncheckedCreateWithoutBookingInput>
    where?: CompanyTimeSlotWhereInput
  }

  export type CompanyTimeSlotUpdateToOneWithWhereWithoutBookingInput = {
    where?: CompanyTimeSlotWhereInput
    data: XOR<CompanyTimeSlotUpdateWithoutBookingInput, CompanyTimeSlotUncheckedUpdateWithoutBookingInput>
  }

  export type CompanyTimeSlotUpdateWithoutBookingInput = {
    id?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
    event?: EventUpdateOneRequiredWithoutTimeSlotsNestedInput
    company?: CompanyUpdateOneRequiredWithoutTimeSlotsNestedInput
  }

  export type CompanyTimeSlotUncheckedUpdateWithoutBookingInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type EventCreateWithoutHoldsInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    timeSlots?: CompanyTimeSlotCreateNestedManyWithoutEventInput
    registrations?: StudentRegistrationCreateNestedManyWithoutEventInput
    sponsorships?: SponsorshipCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateWithoutHoldsInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    timeSlots?: CompanyTimeSlotUncheckedCreateNestedManyWithoutEventInput
    registrations?: StudentRegistrationUncheckedCreateNestedManyWithoutEventInput
    sponsorships?: SponsorshipUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutHoldsInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutHoldsInput, EventUncheckedCreateWithoutHoldsInput>
  }

  export type CompanyCreateWithoutHoldsInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    employers?: EmployerProfileCreateNestedManyWithoutCompanyInput
    timeSlots?: CompanyTimeSlotCreateNestedManyWithoutCompanyInput
    sponsorships?: SponsorshipCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateWithoutHoldsInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUncheckedCreateNestedManyWithoutCompanyInput
    timeSlots?: CompanyTimeSlotUncheckedCreateNestedManyWithoutCompanyInput
    sponsorships?: SponsorshipUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyCreateOrConnectWithoutHoldsInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutHoldsInput, CompanyUncheckedCreateWithoutHoldsInput>
  }

  export type EventUpsertWithoutHoldsInput = {
    update: XOR<EventUpdateWithoutHoldsInput, EventUncheckedUpdateWithoutHoldsInput>
    create: XOR<EventCreateWithoutHoldsInput, EventUncheckedCreateWithoutHoldsInput>
    where?: EventWhereInput
  }

  export type EventUpdateToOneWithWhereWithoutHoldsInput = {
    where?: EventWhereInput
    data: XOR<EventUpdateWithoutHoldsInput, EventUncheckedUpdateWithoutHoldsInput>
  }

  export type EventUpdateWithoutHoldsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    timeSlots?: CompanyTimeSlotUpdateManyWithoutEventNestedInput
    registrations?: StudentRegistrationUpdateManyWithoutEventNestedInput
    sponsorships?: SponsorshipUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateWithoutHoldsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    timeSlots?: CompanyTimeSlotUncheckedUpdateManyWithoutEventNestedInput
    registrations?: StudentRegistrationUncheckedUpdateManyWithoutEventNestedInput
    sponsorships?: SponsorshipUncheckedUpdateManyWithoutEventNestedInput
  }

  export type CompanyUpsertWithoutHoldsInput = {
    update: XOR<CompanyUpdateWithoutHoldsInput, CompanyUncheckedUpdateWithoutHoldsInput>
    create: XOR<CompanyCreateWithoutHoldsInput, CompanyUncheckedCreateWithoutHoldsInput>
    where?: CompanyWhereInput
  }

  export type CompanyUpdateToOneWithWhereWithoutHoldsInput = {
    where?: CompanyWhereInput
    data: XOR<CompanyUpdateWithoutHoldsInput, CompanyUncheckedUpdateWithoutHoldsInput>
  }

  export type CompanyUpdateWithoutHoldsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUpdateManyWithoutCompanyNestedInput
    timeSlots?: CompanyTimeSlotUpdateManyWithoutCompanyNestedInput
    sponsorships?: SponsorshipUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateWithoutHoldsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUncheckedUpdateManyWithoutCompanyNestedInput
    timeSlots?: CompanyTimeSlotUncheckedUpdateManyWithoutCompanyNestedInput
    sponsorships?: SponsorshipUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type EventCreateWithoutSponsorshipsInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    timeSlots?: CompanyTimeSlotCreateNestedManyWithoutEventInput
    registrations?: StudentRegistrationCreateNestedManyWithoutEventInput
    holds?: SponsorshipHoldCreateNestedManyWithoutEventInput
  }

  export type EventUncheckedCreateWithoutSponsorshipsInput = {
    id?: string
    name: string
    startsAt?: Date | string | null
    endsAt?: Date | string | null
    totalTables: number
    studentRegistrationOpensAt?: Date | string | null
    studentRegistrationClosesAt?: Date | string | null
    studentRegistrationMode?: $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: Date | string | null
    employerRegistrationClosesAt?: Date | string | null
    employerRegistrationMode?: $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: number
    slotWindowEndMinutes?: number
    slotIntervalMinutes?: number
    silverPriceCents?: number
    goldPriceCents?: number
    platinumPriceCents?: number
    silverTables?: number
    goldTables?: number
    platinumTables?: number
    timeSlots?: CompanyTimeSlotUncheckedCreateNestedManyWithoutEventInput
    registrations?: StudentRegistrationUncheckedCreateNestedManyWithoutEventInput
    holds?: SponsorshipHoldUncheckedCreateNestedManyWithoutEventInput
  }

  export type EventCreateOrConnectWithoutSponsorshipsInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutSponsorshipsInput, EventUncheckedCreateWithoutSponsorshipsInput>
  }

  export type CompanyCreateWithoutSponsorshipsInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    employers?: EmployerProfileCreateNestedManyWithoutCompanyInput
    timeSlots?: CompanyTimeSlotCreateNestedManyWithoutCompanyInput
    holds?: SponsorshipHoldCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateWithoutSponsorshipsInput = {
    id?: string
    name: string
    website?: string | null
    description?: string | null
    logoObjectKey?: string | null
    emailDomain?: string | null
    approvalStatus?: $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUncheckedCreateNestedManyWithoutCompanyInput
    timeSlots?: CompanyTimeSlotUncheckedCreateNestedManyWithoutCompanyInput
    holds?: SponsorshipHoldUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyCreateOrConnectWithoutSponsorshipsInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutSponsorshipsInput, CompanyUncheckedCreateWithoutSponsorshipsInput>
  }

  export type EventUpsertWithoutSponsorshipsInput = {
    update: XOR<EventUpdateWithoutSponsorshipsInput, EventUncheckedUpdateWithoutSponsorshipsInput>
    create: XOR<EventCreateWithoutSponsorshipsInput, EventUncheckedCreateWithoutSponsorshipsInput>
    where?: EventWhereInput
  }

  export type EventUpdateToOneWithWhereWithoutSponsorshipsInput = {
    where?: EventWhereInput
    data: XOR<EventUpdateWithoutSponsorshipsInput, EventUncheckedUpdateWithoutSponsorshipsInput>
  }

  export type EventUpdateWithoutSponsorshipsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    timeSlots?: CompanyTimeSlotUpdateManyWithoutEventNestedInput
    registrations?: StudentRegistrationUpdateManyWithoutEventNestedInput
    holds?: SponsorshipHoldUpdateManyWithoutEventNestedInput
  }

  export type EventUncheckedUpdateWithoutSponsorshipsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    startsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    totalTables?: IntFieldUpdateOperationsInput | number
    studentRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    studentRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    employerRegistrationOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    employerRegistrationMode?: EnumStudentRegistrationModeFieldUpdateOperationsInput | $Enums.StudentRegistrationMode
    slotWindowStartMinutes?: IntFieldUpdateOperationsInput | number
    slotWindowEndMinutes?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    silverPriceCents?: IntFieldUpdateOperationsInput | number
    goldPriceCents?: IntFieldUpdateOperationsInput | number
    platinumPriceCents?: IntFieldUpdateOperationsInput | number
    silverTables?: IntFieldUpdateOperationsInput | number
    goldTables?: IntFieldUpdateOperationsInput | number
    platinumTables?: IntFieldUpdateOperationsInput | number
    timeSlots?: CompanyTimeSlotUncheckedUpdateManyWithoutEventNestedInput
    registrations?: StudentRegistrationUncheckedUpdateManyWithoutEventNestedInput
    holds?: SponsorshipHoldUncheckedUpdateManyWithoutEventNestedInput
  }

  export type CompanyUpsertWithoutSponsorshipsInput = {
    update: XOR<CompanyUpdateWithoutSponsorshipsInput, CompanyUncheckedUpdateWithoutSponsorshipsInput>
    create: XOR<CompanyCreateWithoutSponsorshipsInput, CompanyUncheckedCreateWithoutSponsorshipsInput>
    where?: CompanyWhereInput
  }

  export type CompanyUpdateToOneWithWhereWithoutSponsorshipsInput = {
    where?: CompanyWhereInput
    data: XOR<CompanyUpdateWithoutSponsorshipsInput, CompanyUncheckedUpdateWithoutSponsorshipsInput>
  }

  export type CompanyUpdateWithoutSponsorshipsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUpdateManyWithoutCompanyNestedInput
    timeSlots?: CompanyTimeSlotUpdateManyWithoutCompanyNestedInput
    holds?: SponsorshipHoldUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateWithoutSponsorshipsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    emailDomain?: NullableStringFieldUpdateOperationsInput | string | null
    approvalStatus?: EnumEmployerApprovalStatusFieldUpdateOperationsInput | $Enums.EmployerApprovalStatus
    employers?: EmployerProfileUncheckedUpdateManyWithoutCompanyNestedInput
    timeSlots?: CompanyTimeSlotUncheckedUpdateManyWithoutCompanyNestedInput
    holds?: SponsorshipHoldUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type AccountCreateManyUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type SessionCreateManyUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type PostCreateManyCreatedByInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AccountUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUpdateWithoutCreatedByInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateWithoutCreatedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateManyWithoutCreatedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentRegistrationCreateManyStudentInput = {
    id?: string
    eventId: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
  }

  export type StudentRegistrationUpdateWithoutStudentInput = {
    id?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    event?: EventUpdateOneRequiredWithoutRegistrationsNestedInput
    bookings?: StudentSlotBookingUpdateManyWithoutRegistrationNestedInput
  }

  export type StudentRegistrationUncheckedUpdateWithoutStudentInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bookings?: StudentSlotBookingUncheckedUpdateManyWithoutRegistrationNestedInput
  }

  export type StudentRegistrationUncheckedUpdateManyWithoutStudentInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmployerProfileCreateManyCompanyInput = {
    id?: string
    userId: string
    phone?: string | null
    contactEmail?: string | null
    representative1: string
    representative2?: string | null
    representative3?: string | null
    representative4?: string | null
    seekingMajors?: EmployerProfileCreateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileCreateseekingForInput | string[]
  }

  export type CompanyTimeSlotCreateManyCompanyInput = {
    id?: string
    eventId: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
  }

  export type SponsorshipHoldCreateManyCompanyInput = {
    id?: string
    eventId: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
  }

  export type SponsorshipCreateManyCompanyInput = {
    id?: string
    eventId: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
  }

  export type EmployerProfileUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
    user?: UserUpdateOneRequiredWithoutEmployerNestedInput
  }

  export type EmployerProfileUncheckedUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
  }

  export type EmployerProfileUncheckedUpdateManyWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    contactEmail?: NullableStringFieldUpdateOperationsInput | string | null
    representative1?: StringFieldUpdateOperationsInput | string
    representative2?: NullableStringFieldUpdateOperationsInput | string | null
    representative3?: NullableStringFieldUpdateOperationsInput | string | null
    representative4?: NullableStringFieldUpdateOperationsInput | string | null
    seekingMajors?: EmployerProfileUpdateseekingMajorsInput | string[]
    seekingFor?: EmployerProfileUpdateseekingForInput | string[]
  }

  export type CompanyTimeSlotUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
    event?: EventUpdateOneRequiredWithoutTimeSlotsNestedInput
    booking?: StudentSlotBookingUpdateOneWithoutSlotNestedInput
  }

  export type CompanyTimeSlotUncheckedUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
    booking?: StudentSlotBookingUncheckedUpdateOneWithoutSlotNestedInput
  }

  export type CompanyTimeSlotUncheckedUpdateManyWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SponsorshipHoldUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
    event?: EventUpdateOneRequiredWithoutHoldsNestedInput
  }

  export type SponsorshipHoldUncheckedUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
  }

  export type SponsorshipHoldUncheckedUpdateManyWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
  }

  export type SponsorshipUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    event?: EventUpdateOneRequiredWithoutSponsorshipsNestedInput
  }

  export type SponsorshipUncheckedUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SponsorshipUncheckedUpdateManyWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CompanyTimeSlotCreateManyEventInput = {
    id?: string
    companyId: string
    tableNumber?: number
    label: string
    startsAt: Date | string
    endsAt: Date | string
    slotKind?: $Enums.CompanySlotKind
    adminBlockReason?: string | null
  }

  export type StudentRegistrationCreateManyEventInput = {
    id?: string
    studentId: string
    resumeObjectKey?: string | null
    resumeFileName?: string | null
    createdAt?: Date | string
  }

  export type SponsorshipHoldCreateManyEventInput = {
    id?: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    expiresAt: Date | string
    status?: $Enums.HoldStatus
  }

  export type SponsorshipCreateManyEventInput = {
    id?: string
    companyId: string
    tier: $Enums.SponsorshipTier
    tables: number
    squarePaymentId?: string | null
    paidAt?: Date | string | null
  }

  export type CompanyTimeSlotUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
    company?: CompanyUpdateOneRequiredWithoutTimeSlotsNestedInput
    booking?: StudentSlotBookingUpdateOneWithoutSlotNestedInput
  }

  export type CompanyTimeSlotUncheckedUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
    booking?: StudentSlotBookingUncheckedUpdateOneWithoutSlotNestedInput
  }

  export type CompanyTimeSlotUncheckedUpdateManyWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tableNumber?: IntFieldUpdateOperationsInput | number
    label?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slotKind?: EnumCompanySlotKindFieldUpdateOperationsInput | $Enums.CompanySlotKind
    adminBlockReason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StudentRegistrationUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    student?: StudentProfileUpdateOneRequiredWithoutRegistrationsNestedInput
    bookings?: StudentSlotBookingUpdateManyWithoutRegistrationNestedInput
  }

  export type StudentRegistrationUncheckedUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bookings?: StudentSlotBookingUncheckedUpdateManyWithoutRegistrationNestedInput
  }

  export type StudentRegistrationUncheckedUpdateManyWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    studentId?: StringFieldUpdateOperationsInput | string
    resumeObjectKey?: NullableStringFieldUpdateOperationsInput | string | null
    resumeFileName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SponsorshipHoldUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
    company?: CompanyUpdateOneRequiredWithoutHoldsNestedInput
  }

  export type SponsorshipHoldUncheckedUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
  }

  export type SponsorshipHoldUncheckedUpdateManyWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumHoldStatusFieldUpdateOperationsInput | $Enums.HoldStatus
  }

  export type SponsorshipUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    company?: CompanyUpdateOneRequiredWithoutSponsorshipsNestedInput
  }

  export type SponsorshipUncheckedUpdateWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SponsorshipUncheckedUpdateManyWithoutEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    tier?: EnumSponsorshipTierFieldUpdateOperationsInput | $Enums.SponsorshipTier
    tables?: IntFieldUpdateOperationsInput | number
    squarePaymentId?: NullableStringFieldUpdateOperationsInput | string | null
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StudentSlotBookingCreateManyRegistrationInput = {
    id?: string
    slotId: string
    createdAt?: Date | string
  }

  export type StudentSlotBookingUpdateWithoutRegistrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    slot?: CompanyTimeSlotUpdateOneRequiredWithoutBookingNestedInput
  }

  export type StudentSlotBookingUncheckedUpdateWithoutRegistrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slotId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentSlotBookingUncheckedUpdateManyWithoutRegistrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slotId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}