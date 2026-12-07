CREATE TABLE "inscritos_masterclass" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" text NOT NULL,
	"whatsapp" text NOT NULL,
	"especialidad" text DEFAULT '' NOT NULL,
	"usuario_id" text,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "inscritos_masterclass" ADD CONSTRAINT "inscritos_masterclass_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "inscritos_masterclass_whatsapp" ON "inscritos_masterclass" USING btree ("whatsapp");