import React from 'react';
import type { Channel } from '../types';
import ChannelItem from './ChannelItem';

interface ChannelListProps {
  channels: Channel[];
  onEdit: (channel: Channel) => void;
  onDelete: (id: string) => void;
  onDragStart: (id: string) => void;
  onDragEnter: (id: string) => void;
  onDragEnd: () => void;
  draggedItemId: string | null;
}

const ChannelList: React.FC<ChannelListProps> = ({ channels, onEdit, onDelete, onDragStart, onDragEnter, onDragEnd, draggedItemId }) => {
  return (
    <div 
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      onDragEnd={onDragEnd}
    >
      {channels.map(channel => (
        <ChannelItem 
          key={channel.id} 
          channel={channel} 
          onEdit={onEdit} 
          onDelete={onDelete} 
          onDragStart={onDragStart}
          onDragEnter={onDragEnter}
          isDragging={draggedItemId === channel.id}
        />
      ))}
    </div>
  );
};

export default ChannelList;