import React from 'react';
import type { Channel } from '../types';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';
import { TvIcon } from './icons/TvIcon';

interface ChannelItemProps {
  channel: Channel;
  onEdit: (channel: Channel) => void;
  onDelete: (id: string) => void;
  onDragStart: (id: string) => void;
  onDragEnter: (id: string) => void;
  isDragging: boolean;
}

const ChannelItem: React.FC<ChannelItemProps> = ({ channel, onEdit, onDelete, onDragStart, onDragEnter, isDragging }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.style.display = 'none';
    const parent = e.currentTarget.parentElement;
    if (parent) {
      const placeholder = parent.querySelector('.placeholder-icon');
      if (placeholder) {
        placeholder.classList.remove('hidden');
      }
    }
  };

  return (
    <div 
      className={`bg-background-light rounded-lg shadow-lg overflow-hidden flex flex-col transition-all transform hover:-translate-y-1 hover:shadow-2xl duration-300 cursor-grab ${isDragging ? 'opacity-50' : ''}`}
      draggable={true}
      onDragStart={() => onDragStart(channel.id)}
      onDragEnter={() => onDragEnter(channel.id)}
      onDragOver={(e) => e.preventDefault()}
    >
      <div className="h-40 bg-background-lighter flex items-center justify-center relative">
        <img 
          src={channel.logo || 'invalid-url'}
          alt={`${channel.name} logo`}
          className="max-h-full max-w-full object-contain"
          onError={handleImageError}
        />
        <div className="placeholder-icon hidden absolute inset-0 flex items-center justify-center">
            <TvIcon className="w-20 h-20 text-text-muted opacity-50" />
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold text-brand-light uppercase tracking-wider">{channel.group}</p>
          <h3 className="text-lg font-bold text-text-primary mt-1 truncate" title={channel.name}>{channel.name}</h3>
          <p className="text-sm text-text-muted mt-2 break-all truncate" title={channel.url}>{channel.url}</p>
        </div>
        <div className="mt-4 flex justify-end space-x-2">
          <button
            onClick={() => onEdit(channel)}
            className="p-2 rounded-full text-text-secondary hover:bg-background-lighter hover:text-brand-light transition-colors duration-200"
            aria-label="Edit Channel"
          >
            <EditIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => {
              if (true) {
                onDelete(channel.id);
              }
            }}
            className="p-2 rounded-full text-text-secondary hover:bg-background-lighter hover:text-red-500 transition-colors duration-200"
            aria-label="Delete Channel"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChannelItem;