CREATE TABLE "repaso_tarjetas" (
	"usuario_id" text NOT NULL,
	"tarjeta_id" text NOT NULL,
	"caja" smallint DEFAULT 0 NOT NULL,
	"proxima" date NOT NULL,
	CONSTRAINT "repaso_tarjetas_usuario_id_tarjeta_id_pk" PRIMARY KEY("usuario_id","tarjeta_id")
);
--> statement-breakpoint
CREATE TABLE "tarjetas" (
	"id" text PRIMARY KEY NOT NULL,
	"tema_id" text NOT NULL,
	"leccion_id" text NOT NULL,
	"contexto" text NOT NULL,
	"frente" text NOT NULL,
	"reverso" jsonb NOT NULL,
	"orden" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "repaso_tarjetas" ADD CONSTRAINT "repaso_tarjetas_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "repaso_tarjetas" ADD CONSTRAINT "repaso_tarjetas_tarjeta_id_tarjetas_id_fk" FOREIGN KEY ("tarjeta_id") REFERENCES "public"."tarjetas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tarjetas" ADD CONSTRAINT "tarjetas_tema_id_temas_id_fk" FOREIGN KEY ("tema_id") REFERENCES "public"."temas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tarjetas" ADD CONSTRAINT "tarjetas_leccion_id_lecciones_id_fk" FOREIGN KEY ("leccion_id") REFERENCES "public"."lecciones"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "repaso_tarjetas_proxima" ON "repaso_tarjetas" USING btree ("usuario_id","proxima");--> statement-breakpoint
CREATE INDEX "tarjetas_tema" ON "tarjetas" USING btree ("tema_id");