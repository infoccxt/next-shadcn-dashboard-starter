'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  FolderIcon,
  ClockIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { useI18n } from '@/components/layout/LanguageProvider';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/Table';
import { CreateProjectModal } from '@/features/projects/ui/CreateProjectModal';

type Project = {
  id: string;
  name: string;
  description?: string;
  isStarred: boolean;
  lastModified: string;
  modifiedBy: string;
};

const mockProjects: Project[] = [
  {
    id: 'learning-project',
    name: 'Learning',
    description: 'Training project for AIP workflow exercises',
    isStarred: true,
    lastModified: 'Dec 21, 2025, 9:10 AM',
    modifiedBy: 'You'
  },
  {
    id: 'gena-applied',
    name: '[Gena] Applied Notional Project',
    description: 'Applied notional data management project',
    isStarred: true,
    lastModified: 'Nov 13, 2024, 11:02 AM',
    modifiedBy: 'Gena Coblentz'
  },
  {
    id: 'data-analytics',
    name: 'Data Analytics Project',
    description: 'Enterprise data analytics and reporting',
    isStarred: false,
    lastModified: 'Nov 12, 2024, 3:45 PM',
    modifiedBy: 'John Doe'
  },
  {
    id: 'customer-insights',
    name: 'Customer Insights',
    description: 'Customer behavior and segmentation analysis',
    isStarred: false,
    lastModified: 'Nov 11, 2024, 9:30 AM',
    modifiedBy: 'Jane Smith'
  }
];

export default function ProjectsPage() {
  const { t } = useI18n();
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProject = (
    projectData: Omit<Project, 'id' | 'lastModified' | 'modifiedBy'>
  ) => {
    const now = new Date();
    const lastModified = now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    const newProject: Project = {
      ...projectData,
      id: `project-${Date.now()}`,
      lastModified,
      modifiedBy: 'You'
    };
    setProjects([newProject, ...projects]);
  };

  return (
    <div className='space-y-6'>
      <div className='border-border bg-card text-muted-foreground flex items-center gap-2 border-b px-4 py-2 text-sm'>
        <button className='text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg px-3 py-1.5 font-medium'>
          Data Catalog
        </button>
        <button className='text-foreground bg-muted rounded-lg px-3 py-1.5 font-medium'>
          Projects
        </button>
        <button className='text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg px-3 py-1.5 font-medium'>
          Shared with you
        </button>
      </div>

      <div className='flex items-center justify-between'>
        <h1 className='text-foreground text-2xl font-bold'>
          {t('Projects', '项目')}
        </h1>
        <Button variant='primary' onClick={() => setShowCreateModal(true)}>
          + New project
        </Button>
      </div>

      <Card className='border-border'>
        <CardHeader className='border-border bg-muted/50 border-b px-6 py-4'>
          <div className='flex items-center justify-between gap-3'>
            <div className='w-full max-w-xl'>
              <Input
                type='text'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Search by name or description...', '搜索...')}
                className='w-full'
              />
            </div>
            <div className='text-muted-foreground flex items-center gap-2 text-xs'>
              <button className='border-border bg-background flex items-center gap-1 rounded-md border px-2.5 py-1.5'>
                Organizations
                <ChevronDownIcon className='h-3.5 w-3.5' />
              </button>
              <button className='border-border bg-background flex items-center gap-1 rounded-md border px-2.5 py-1.5'>
                Any role
                <ChevronDownIcon className='h-3.5 w-3.5' />
              </button>
              <button className='border-border bg-background flex items-center gap-1 rounded-md border px-2.5 py-1.5'>
                Tags
                <ChevronDownIcon className='h-3.5 w-3.5' />
              </button>
              <button className='border-border bg-background flex items-center gap-1 rounded-md border px-2.5 py-1.5'>
                Relevance
                <ChevronDownIcon className='h-3.5 w-3.5' />
              </button>
            </div>
          </div>
        </CardHeader>

        <CardContent className='p-0'>
          {filteredProjects.length === 0 ? (
            <div className='py-16 text-center'>
              <FolderIcon className='text-muted-foreground/40 mx-auto h-14 w-14' />
              <p className='text-muted-foreground mt-4 text-sm font-medium'>
                {t('No projects found', '未找到项目')}
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className='border-border border-b hover:bg-transparent'>
                  <TableHead className='text-muted-foreground font-semibold'>
                    FILE NAME
                  </TableHead>
                  <TableHead className='text-muted-foreground font-semibold'>
                    LAST MODIFIED
                  </TableHead>
                  <TableHead className='text-muted-foreground font-semibold'>
                    TAGS
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.map((project) => (
                  <TableRow key={project.id} className='cursor-pointer'>
                    <TableCell>
                      <Link
                        href={`/app/projects/${project.id}`}
                        className='flex items-center gap-3 no-underline hover:no-underline'
                      >
                        <div className='bg-muted flex h-10 w-10 items-center justify-center rounded-lg'>
                          <FolderIcon className='text-muted-foreground h-5 w-5' />
                        </div>
                        <div className='min-w-0'>
                          <div className='flex items-center gap-2'>
                            <p className='text-foreground truncate font-semibold'>
                              {project.name}
                            </p>
                            {project.isStarred && (
                              <StarIconSolid className='h-4 w-4 flex-shrink-0 text-amber-500' />
                            )}
                          </div>
                          {project.description && (
                            <p className='text-muted-foreground mt-0.5 truncate text-xs'>
                              {project.description}
                            </p>
                          )}
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className='text-muted-foreground flex items-center gap-2 text-sm'>
                        <div className='text-muted-foreground flex items-center gap-2 text-sm'>
                          <ClockIcon className='h-4 w-4' />
                          <span>{project.lastModified}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className='text-muted-foreground text-sm'>
                      {project.isStarred ? 'Favorite' : '—'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <CreateProjectModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateProject}
      />
    </div>
  );
}
