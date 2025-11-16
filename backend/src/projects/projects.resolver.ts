import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { Project } from './entities/project.entity';
import { CreateProjectInput } from './dto/create-project.input';
import { UpdateProjectInput } from './dto/update-project.input';
import { ProjectStatus } from '../common/enums/project-status.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver(() => Project)
@UseGuards(JwtAuthGuard)
export class ProjectsResolver {
  constructor(private projectsService: ProjectsService) {}

  @Mutation(() => Project)
  createProject(
    @Args('input') createProjectInput: CreateProjectInput,
    @CurrentUser() user: any,
  ) {
    return this.projectsService.create(createProjectInput, user.id);
  }

  @Query(() => [Project], { name: 'projects' })
  findAll(
    @CurrentUser() user: any,
    @Args('status', { nullable: true, type: () => ProjectStatus })
    status?: ProjectStatus,
  ) {
    return this.projectsService.findAll(user.id, status);
  }

  @Query(() => Project, { name: 'project' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.projectsService.findOne(id);
  }

  @Mutation(() => Project)
  updateProject(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateProjectInput: UpdateProjectInput,
  ) {
    return this.projectsService.update(id, updateProjectInput);
  }

  @Mutation(() => Project)
  removeProject(@Args('id', { type: () => ID }) id: string) {
    return this.projectsService.remove(id);
  }
}
