DROP INDEX "comisiones_usuario_unico";--> statement-breakpoint
ALTER TABLE "referidores" ADD COLUMN "tipo" text DEFAULT 'vendedor' NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "comisiones_usuario_referidor_unico" ON "comisiones" USING btree ("usuario_id","referidor_id");