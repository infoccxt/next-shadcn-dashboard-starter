'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BoltIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  EllipsisHorizontalIcon
} from '@heroicons/react/24/outline';

type ActionType = {
  id: string;
  name: string;
  description: string;
  status: 'Active' | 'Experimental' | 'Deprecated';
  lastModified: string;
};

const actionTypes: ActionType[] = [
  {
    id: 'create-ticket',
    name: 'Create Ticket',
    description: 'Creates a new ticket in the system',
    status: 'Active',
    lastModified: '2 hours ago'
  },
  {
    id: 'update-status',
    name: 'Update Status',
    description: 'Updates the status of an existing ticket',
    status: 'Active',
    lastModified: '1 day ago'
  },
  {
    id: 'assign-owner',
    name: 'Assign Owner',
    description: 'Assigns a ticket to a specific user',
    status: 'Experimental',
    lastModified: '3 days ago'
  },
  {
    id: 'close-ticket',
    name: 'Close Ticket',
    description: 'Marks a ticket as closed and archives it',
    status: 'Active',
    lastModified: '1 week ago'
  },
  {
    id: 'escalate-incident',
    name: 'Escalate Incident',
    description: 'Escalates a high priority incident to the management team',
    status: 'Deprecated',
    lastModified: '2 months ago'
  }
];

export default function ActionTypesPage() {
  const [search, setSearch] = useState('');

  const filteredActionTypes = actionTypes.filter(
    (action) =>
      action.name.toLowerCase().includes(search.toLowerCase()) ||
      action.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='flex min-h-screen flex-col bg-slate-50'>
      {/* Header */}
      <header className='border-b border-slate-200 bg-white px-6 py-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600'>
              <BoltIcon className='h-6 w-6' />
            </div>
            <div>
              <h1 className='text-xl font-semibold text-slate-900'>
                Action Types
              </h1>
              <p className='text-sm text-slate-500'>
                Manage actions that users can take on objects
              </p>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <div className='relative w-64'>
              <MagnifyingGlassIcon className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
              <input
                type='text'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Search action types...'
                className='focus:border-brand focus:ring-brand/30 w-full rounded-lg border border-slate-300 bg-white py-2 pr-4 pl-9 text-sm text-slate-900 outline-none focus:ring-2'
              />
            </div>
            <button className='bg-brand flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600'>
              <PlusIcon className='h-4 w-4' />
              New Action Type
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className='flex-1 px-6 py-6'>
        <div className='overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
          <table className='min-w-full text-left text-sm text-slate-600'>
            <thead className='border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500 uppercase'>
              <tr>
                <th className='px-6 py-3'>Name</th>
                <th className='px-6 py-3'>Description</th>
                <th className='px-6 py-3'>Status</th>
                <th className='px-6 py-3'>Last Modified</th>
                <th className='px-6 py-3 text-right'>Actions</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {filteredActionTypes.map((action) => (
                <tr
                  key={action.id}
                  className='transition-colors hover:bg-slate-50'
                >
                  <td className='px-6 py-4'>
                    <Link
                      href={`/app/action-types/${action.id}`}
                      className='hover:text-brand flex items-center gap-3 font-medium text-slate-900'
                    >
                      <BoltIcon className='h-5 w-5 text-slate-400' />
                      {action.name}
                    </Link>
                  </td>
                  <td className='px-6 py-4 text-slate-500'>
                    {action.description}
                  </td>
                  <td className='px-6 py-4'>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        action.status === 'Active'
                          ? 'bg-green-50 text-green-700 ring-1 ring-green-600/20 ring-inset'
                          : action.status === 'Experimental'
                            ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20 ring-inset'
                            : 'bg-slate-50 text-slate-600 ring-1 ring-slate-500/10 ring-inset'
                      }`}
                    >
                      {action.status}
                    </span>
                  </td>
                  <td className='px-6 py-4 text-slate-500'>
                    {action.lastModified}
                  </td>
                  <td className='px-6 py-4 text-right'>
                    <button className='text-slate-400 hover:text-slate-600'>
                      <EllipsisHorizontalIcon className='h-5 w-5' />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredActionTypes.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className='px-6 py-12 text-center text-slate-500'
                  >
                    <div className='flex flex-col items-center justify-center'>
                      <MagnifyingGlassIcon className='mb-2 h-8 w-8 text-slate-300' />
                      <p>No action types found matching “{search}”</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
