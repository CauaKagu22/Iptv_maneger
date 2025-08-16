import React, { useRef } from 'react';
import { PlusIcon } from './icons/PlusIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { TvIcon } from './icons/TvIcon';
import { UploadIcon } from './icons/UploadIcon';

interface HeaderProps {
  onAddChannel: () => void;
  onDownload: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Header: React.FC<HeaderProps> = ({ onAddChannel, onDownload, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <header className="bg-background-light shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <TvIcon className="h-10 w-10 text-brand-primary" />
            <h1 className="ml-3 text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
              IPTV M3U8 Manager
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <input
              type="file"
              ref={fileInputRef}
              onChange={onImport}
              className="hidden"
              accept=".m3u8,.m3u"
            />
            <button
              onClick={handleImportClick}
              className="inline-flex items-center px-4 py-2 border border-brand-light text-sm font-medium rounded-md text-brand-light bg-transparent hover:bg-brand-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-light focus:ring-brand-light transition-colors duration-200"
            >
              <UploadIcon className="h-5 w-5 mr-2" />
              Import .m3u8
            </button>
             <button
              onClick={onAddChannel}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-light focus:ring-brand-light transition-colors duration-200"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Channel
            </button>
            <button
              onClick={onDownload}
              className="inline-flex items-center px-4 py-2 border border-brand-light text-sm font-medium rounded-md text-brand-light bg-transparent hover:bg-brand-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-light focus:ring-brand-light transition-colors duration-200"
            >
              <DownloadIcon className="h-5 w-5 mr-2" />
              Download .m3u8
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;