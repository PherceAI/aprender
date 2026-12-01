ALTER TABLE "referidores" ADD COLUMN "visto_panel" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "usuarios" ADD COLUMN "demo_de" integer;--> statement-breakpoint
ALTER TABLE "usuarios" ADD CONSTRAINT "usuarios_demo_de_referidores_id_fk" FOREIGN KEY ("demo_de") REFERENCES "public"."referidores"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "usuarios_demo_unico" ON "usuarios" USING btree ("demo_de");