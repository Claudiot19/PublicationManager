import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export enum PublicationStatus {
  Activo = 'activo',
  Inactivo = 'inactivo',
}

export type PublicationDocument = HydratedDocument<Publication>;

@Schema({
  collection: 'publications',
  timestamps: true,
})
export class Publication {
  @Prop({ type: String, required: true, trim: true, minlength: 3 })
  title!: string;

  @Prop({ type: String, required: true, trim: true, minlength: 10 })
  description!: string;

  @Prop({ type: String, required: true, trim: true, minlength: 3 })
  author!: string;

  @Prop({
    type: String,
    required: true,
    enum: Object.values(PublicationStatus),
    default: PublicationStatus.Activo,
  })
  status!: PublicationStatus;

  @Prop({ type: Date, default: null })
  deletedAt!: Date | null;
}

export const PublicationSchema = SchemaFactory.createForClass(Publication);

PublicationSchema.index({ deletedAt: 1, createdAt: -1 });
