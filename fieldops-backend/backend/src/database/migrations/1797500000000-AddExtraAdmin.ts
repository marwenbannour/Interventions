import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Crée un compte ADMIN supplémentaire à partir des variables d'environnement
 * EXTRA_ADMIN_EMAIL et EXTRA_ADMIN_PASSWORD_HASH (hash bcrypt).
 * Sans ces variables, la migration ne fait rien.
 */
export class AddExtraAdmin1797500000000 implements MigrationInterface {
  name = 'AddExtraAdmin1797500000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const email = process.env.EXTRA_ADMIN_EMAIL;
    const hash = process.env.EXTRA_ADMIN_PASSWORD_HASH;
    if (!email || !hash) return;

    await queryRunner.query(
      `INSERT INTO "users" ("organizationId", "email", "passwordHash", "firstName", "lastName", "role", "status", "mfaEnabled")
       SELECT "organizationId", $1, $2, 'Marwen', 'Bannour', 'ADMIN', 'ACTIVE', false
       FROM "users" WHERE "role" = 'ADMIN' ORDER BY "createdAt" ASC LIMIT 1
       ON CONFLICT DO NOTHING`,
      [email, hash],
    );
  }

  public async down(): Promise<void> {
    // Aucune action : on ne supprime pas de compte automatiquement.
  }
}
