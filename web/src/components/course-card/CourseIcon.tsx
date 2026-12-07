import React from 'react';
import {
  Award,
  Building2,
  Cloud,
  Cpu,
  FlaskConical,
  GitBranch,
  MessageSquare,
  Plug,
  Radio,
  Shield,
  Sparkles,
  Tag,
  Terminal,
  Users,
} from 'lucide-react';
import type { CourseIconKey } from '../../lib/courseSections';

interface CourseIconProps {
  iconKey: CourseIconKey;
  className: string;
  color: string;
}

export const CourseIcon: React.FC<CourseIconProps> = React.memo(({ iconKey, className, color }) => {
  const props = { className, strokeWidth: 1.6, style: { color } };
  switch (iconKey) {
    case 'chat':
      return <MessageSquare {...props} />;
    case 'code':
      return <Terminal {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'tag':
      return <Tag {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'git':
      return <GitBranch {...props} />;
    case 'plug':
      return <Plug {...props} />;
    case 'flask':
      return <FlaskConical {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'radio':
      return <Radio {...props} />;
  }
});
