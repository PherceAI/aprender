CREATE TABLE "comisiones" (
	"id" serial PRIMARY KEY NOT NULL,
	"referidor_id" integer NOT NULL,
	"usuario_id" text NOT NULL,
	"pago_id" integer NOT NULL,
	"monto" integer NOT NULL,
	"estado" text DEFAULT 'por-pagar' NOT NULL,
	"creada" timestamp with time zone DEFAULT now() NOT NULL,
	"pagada" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "referidores" (
	"id" serial PRIMARY KEY NOT NULL,
	"codigo" text NOT NULL,
	"tipo" text NOT NULL,
	"nombre" text NOT NULL,
	"usuario_id" text,
	"comision" integer NOT NULL,
	"contacto" text DEFAULT '' NOT NULL,
	"cobro" text DEFAULT '' NOT NULL,
	"clave_panel" text,
	"activo" boolean DEFAULT true NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "referidos" (
	"usuario_id" text PRIMARY KEY NOT NULL,
	"referidor_id" integer NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "comisiones" ADD CONSTRAINT "comisiones_referidor_id_referidores_id_fk" FOREIGN KEY ("referidor_id") REFERENCES "public"."referidores"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comisiones" ADD CONSTRAINT "comisiones_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comisiones" ADD CONSTRAINT "comisiones_pago_id_pagos_id_fk" FOREIGN KEY ("pago_id") REFERENCES "public"."pagos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "referidores" ADD CONSTRAINT "referidores_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "referidos" ADD CONSTRAINT "referidos_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "referidos" ADD CONSTRAINT "referidos_referidor_id_referidores_id_fk" FOREIGN KEY ("referidor_id") REFERENCES "public"."referidores"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "comisiones_usuario_unico" ON "comisiones" USING btree ("usuario_id");--> statement-breakpoint
CREATE INDEX "comisiones_referidor" ON "comisiones" USING btree ("referidor_id");--> statement-breakpoint
CREATE UNIQUE INDEX "referidores_codigo_unico" ON "referidores" USING btree ("codigo");--> statement-breakpoint
CREATE UNIQUE INDEX "referidores_usuario_unico" ON "referidores" USING btree ("usuario_id");--> statement-breakpoint
CREATE UNIQUE INDEX "referidores_panel_unico" ON "referidores" USING btree ("clave_panel");--> statement-breakpoint
CREATE INDEX "referidos_referidor" ON "referidos" USING btree ("referidor_id");