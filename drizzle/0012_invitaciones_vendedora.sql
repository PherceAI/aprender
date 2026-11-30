CREATE TABLE "invitaciones_vendedora" (
	"token" text PRIMARY KEY NOT NULL,
	"referidor_id" integer,
	"comision" integer NOT NULL,
	"creada" timestamp with time zone DEFAULT now() NOT NULL,
	"vence" timestamp with time zone NOT NULL,
	"usada" timestamp with time zone,
	"usuario_id" text
);
--> statement-breakpoint
ALTER TABLE "invitaciones_vendedora" ADD CONSTRAINT "invitaciones_vendedora_referidor_id_referidores_id_fk" FOREIGN KEY ("referidor_id") REFERENCES "public"."referidores"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invitaciones_vendedora" ADD CONSTRAINT "invitaciones_vendedora_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE set null ON UPDATE no action;