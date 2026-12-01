-- 30 nov 2026: solo los vendedores del equipo ganan comisión. Se borran los enlaces automáticos de los docentes
-- (con sus recomendados y comisiones, por cascada), la comisión variable y el panel privado sin cuenta.
DELETE FROM "referidores" WHERE "tipo" = 'docente';--> statement-breakpoint
ALTER TABLE "invitaciones_vendedora" DROP CONSTRAINT "invitaciones_vendedora_referidor_id_referidores_id_fk";
--> statement-breakpoint
DROP INDEX "referidores_panel_unico";--> statement-breakpoint
ALTER TABLE "invitaciones_vendedora" DROP COLUMN "referidor_id";--> statement-breakpoint
ALTER TABLE "invitaciones_vendedora" DROP COLUMN "comision";--> statement-breakpoint
ALTER TABLE "referidores" DROP COLUMN "tipo";--> statement-breakpoint
ALTER TABLE "referidores" DROP COLUMN "comision";--> statement-breakpoint
ALTER TABLE "referidores" DROP COLUMN "clave_panel";