import {Body, Controller, Get, Param, Post, Res, UnauthorizedException, UseGuards} from '@nestjs/common';
import {Concept, ConceptId} from 'common/interfaces/concept';
import {DbService} from '../../services/db/db.service';
import {ApiError} from '../../classes/api-error';
import {HttpAdapterHost} from '@nestjs/core';
import {ExpressAdapter} from '@nestjs/platform-express';
import {AuthGuard} from '../../guards/auth.guard';
import {User} from 'common/interfaces/user';
import {UserDecorator} from '../../decorators/user.decorator';
import {UpdateService} from '../../services/update/update.service';
import {isConceptType} from 'common/functions/constants.typeguards';
import {conceptDiff} from '../../functions/concept';

@Controller('concept')
export class ConceptController {
  constructor(
    private readonly db: DbService,
    private readonly us: UpdateService,
    private readonly httpAdapterHost: HttpAdapterHost<ExpressAdapter>
  ) {
  }

  @Get(':type/:id')
  async get(
    @Param('type') type: string,
    @Param('id') id: string,
    @UserDecorator() user: User | null
  ): Promise<Concept> {
    const c = await this.db.getConcept(type, id, user);
    if (!c) throw new ApiError('not-found', ['concept', type, id]);
    return c;
  }

  @Post()
  @UseGuards(AuthGuard)
  async post(
    @Body() concept: Concept, // TODO it might contain a incomplete concept (no id)
    @Res({passthrough: true}) res: Response,
    @UserDecorator() user: User | null
  ): Promise<ConceptId> {
    if (!user) throw new UnauthorizedException();

    const diff = await this.db.upcertConcept(concept, user);
    const updated = (diff.id.id === concept.id.id) && (diff.id.type === concept.id.type);
    this.httpAdapterHost.httpAdapter.status(res, updated ? 200 : 201);
    return diff.id;   // TODO: make it return the diff
  }

  @Post(':type/:id/update')
  async update(
    @Param('type') type: string,
    @Param('id') id: string,
    @Res({passthrough: true}) res: Response,
    @UserDecorator() user: User | null
  ): Promise<Concept> {
    if (!user) throw new UnauthorizedException();
    if (!isConceptType(type)) throw new ApiError('invalid-data', ['invalid-type', type]);

    // TODO check auth beforehand in a meaningful way
    const newVersion = await this.us.update({id, type});
    const diff = await this.db.upcertConcept(newVersion, user);

    // TODO decide about synchronizity. If the refresh runs in the background, return 202 Accepted.

    this.httpAdapterHost.httpAdapter.status(res, 200);

    return diff; // TODO it should return the diff | or if there was an actual change?
  }
}
