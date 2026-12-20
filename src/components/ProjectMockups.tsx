import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  project: ProjectItem;
  mode?: 'card' | 'modal';
}

export function ProjectPreview({ project, mode = 'card' }: ProjectPreviewProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [project.previewUrl]);

  if (failed) {
    return (
      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#121214] p-6 text-center">
        <Globe className="h-8 w-8 text-zinc-600" aria-hidden="true" />
        <p className="font-display mt-3 text-xl font-bold text-white">{project.title}</p>
        <p className="mt-1 text-xs text-zinc-400">{project.domain}</p>
      </div>
    );
  }

  if (mode === 'modal') {
    return (
      <div className="relative flex w-full items-center justify-center bg-[#090909]">
        <img
          src={project.previewUrl}
          alt={project.previewAlt}
          onError={() => setFailed(true)}
          className="block max-h-[54vh] w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121214]">
      <img
        src={project.previewUrl}
        alt={project.previewAlt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="block h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
