import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Channel } from './types';
import Header from './components/Header';
import ChannelList from './components/ChannelList';
import ChannelForm from './components/ChannelForm';
import { TvIcon } from './components/icons/TvIcon';

const App: React.FC = () => {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingChannel, setEditingChannel] = useState<Channel | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);

  const dragOverItemId = useRef<string | null>(null);

  useEffect(() => {
    try {
      const storedChannels = localStorage.getItem('iptv-channels');
      if (storedChannels) {
        setChannels(JSON.parse(storedChannels));
      }
    } catch (error) {
      console.error("Failed to load channels from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('iptv-channels', JSON.stringify(channels));
    } catch (error) {
      console.error("Failed to save channels to localStorage", error);
    }
  }, [channels]);

  const handleAddChannel = (channel: Omit<Channel, 'id'>) => {
    const newChannel: Channel = { ...channel, id: crypto.randomUUID() };
    setChannels(prev => [...prev, newChannel]);
  };

  const handleUpdateChannel = (updatedChannel: Channel) => {
    setChannels(prev => prev.map(ch => ch.id === updatedChannel.id ? updatedChannel : ch));
  };

  const handleDeleteChannel = (id: string) => {
    setChannels(prev => prev.filter(ch => ch.id !== id));
  };

  const openAddForm = () => {
    setEditingChannel(null);
    setIsFormOpen(true);
  };

  const openEditForm = (channel: Channel) => {
    setEditingChannel(channel);
    setIsFormOpen(true);
  };
  
  const generateM3U8Content = useCallback(() => {
    let content = "#EXTM3U\n";
    channels.forEach(channel => {
      const name = channel.name.trim();
      const logo = channel.logo.trim();
      const group = channel.group.trim();
      const tvgId = channel.tvgId.trim();
      const url = channel.url.trim();

      content += `#EXTINF:-1 tvg-id="${tvgId}" tvg-name="${name}" tvg-logo="${logo}" group-title="${group}",${name}\n`;
      content += `${url}\n`;
    });
    return content;
  }, [channels]);

  const downloadM3U8 = useCallback(() => {
    if (channels.length === 0) {
      alert("Please add at least one channel before downloading.");
      return;
    }
    const content = generateM3U8Content();
    const blob = new Blob([content], { type: 'application/vnd.apple.mpegurl;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'playlist.m3u8';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [channels, generateM3U8Content]);

  const parseM3U8Content = (content: string): Omit<Channel, 'id'>[] => {
    const parsedChannels: Omit<Channel, 'id'>[] = [];
    const lines = content.split('\n').map(line => line.trim()).filter(Boolean);
  
    if (lines[0] !== '#EXTM3U') {
      throw new Error('Invalid M3U8 file: Missing #EXTM3U header.');
    }
  
    for (let i = 1; i < lines.length; i += 2) {
      const infoLine = lines[i];
      const urlLine = lines[i + 1];
  
      if (infoLine && infoLine.startsWith('#EXTINF:') && urlLine) {
        let name = infoLine.match(/tvg-name="([^"]*)"/)?.[1] || '';
        if (!name) {
            name = infoLine.split(',').pop()?.trim() || 'No Name';
        }
        
        const tvgId = infoLine.match(/tvg-id="([^"]*)"/)?.[1] || '';
        const logo = infoLine.match(/tvg-logo="([^"]*)"/)?.[1] || '';
        const group = infoLine.match(/group-title="([^"]*)"/)?.[1] || '';
        
        parsedChannels.push({
          name,
          url: urlLine,
          logo,
          group,
          tvgId,
        });
      }
    }
    return parsedChannels;
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (channels.length > 0) {
        if (!window.confirm("This will replace your current channel list. Are you sure?")) {
            event.target.value = '';
            return;
        }
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const content = e.target?.result as string;
            if (!content) throw new Error("File is empty.");
            const parsedChannels = parseM3U8Content(content);
            const newChannelsWithIds = parsedChannels.map(ch => ({ ...ch, id: crypto.randomUUID() }));
            setChannels(newChannelsWithIds);
        } catch (error) {
            console.error("Failed to parse M3U8 file", error);
            alert(`Error parsing file: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            event.target.value = '';
        }
    };
    reader.onerror = () => {
        alert("Error reading file.");
        event.target.value = '';
    };
    reader.readAsText(file);
  };

  const handleDragStart = (id: string) => {
    setDraggedItemId(id);
  };

  const handleDragEnter = (id: string) => {
    dragOverItemId.current = id;
  };

  const handleDragEnd = () => {
    if (!draggedItemId || !dragOverItemId.current || draggedItemId === dragOverItemId.current) {
        setDraggedItemId(null);
        return;
    }

    const dragChannelIndex = channels.findIndex(ch => ch.id === draggedItemId);
    const dragOverChannelIndex = channels.findIndex(ch => ch.id === dragOverItemId.current);

    if (dragChannelIndex !== -1 && dragOverChannelIndex !== -1) {
        const reorderedChannels = [...channels];
        const [draggedItem] = reorderedChannels.splice(dragChannelIndex, 1);
        reorderedChannels.splice(dragOverChannelIndex, 0, draggedItem);
        setChannels(reorderedChannels);
    }
    
    setDraggedItemId(null);
    dragOverItemId.current = null;
  };


  return (
    <div className="min-h-screen bg-background text-text-primary font-sans">
      <Header onAddChannel={openAddForm} onDownload={downloadM3U8} onImport={handleImport} />
      <main className="container mx-auto px-4 py-8">
        {channels.length > 0 ? (
          <ChannelList 
            channels={channels} 
            onEdit={openEditForm} 
            onDelete={handleDeleteChannel}
            onDragStart={handleDragStart}
            onDragEnter={handleDragEnter}
            onDragEnd={handleDragEnd}
            draggedItemId={draggedItemId}
          />
        ) : (
          <div className="text-center py-20 px-6 bg-background-light rounded-lg shadow-lg">
            <TvIcon className="mx-auto h-24 w-24 text-brand-primary" />
            <h2 className="mt-6 text-2xl font-bold text-text-primary">Welcome to Your IPTV Manager</h2>
            <p className="mt-2 text-lg text-text-secondary">Your channel list is currently empty.</p>
            <p className="mt-1 text-md text-text-muted">Import an existing `.m3u8` file or add a channel to get started!</p>
             <button
              onClick={openAddForm}
              className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-light focus:ring-brand-light transition-colors duration-200"
            >
              Add Your First Channel
            </button>
          </div>
        )}
      </main>
      {isFormOpen && (
        <ChannelForm 
          onClose={() => setIsFormOpen(false)} 
          onAdd={handleAddChannel} 
          onUpdate={handleUpdateChannel}
          channelToEdit={editingChannel}
        />
      )}
    </div>
  );
};

export default App;