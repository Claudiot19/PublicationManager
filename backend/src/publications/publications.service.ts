import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { UpdatePublicationDto } from './dto/update-publication.dto';
import { Publication, PublicationDocument } from './schemas/publication.schema';

@Injectable()
export class PublicationsService {
  constructor(
    @InjectModel(Publication.name)
    private readonly publicationModel: Model<PublicationDocument>,
  ) {}

  async findAll(): Promise<PublicationDocument[]> {
    return this.publicationModel
      .find({ deletedAt: null })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOne(id: string): Promise<PublicationDocument> {
    const publication = await this.publicationModel
      .findOne({ _id: id, deletedAt: null })
      .exec();

    if (!publication) {
      throw new NotFoundException(`No se encontro la publicacion con id ${id}`);
    }

    return publication;
  }

  async create(payload: CreatePublicationDto): Promise<PublicationDocument> {
    const created = new this.publicationModel(payload);
    return created.save();
  }

  async update(id: string, payload: UpdatePublicationDto): Promise<PublicationDocument> {
    const existing = await this.findOne(id);

    Object.assign(existing, payload);
    return existing.save();
  }

  async softDelete(id: string): Promise<{ id: string; deletedAt: Date }> {
    const existing = await this.findOne(id);
    existing.deletedAt = new Date();
    await existing.save();
    return { id, deletedAt: existing.deletedAt };
  }
}
