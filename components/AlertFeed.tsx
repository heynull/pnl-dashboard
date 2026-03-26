'use client';

import { useAlertFeed } from '@/hooks/useAlertFeed';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { AlertCircle, AlertTriangle, Info, AlertOctagon } from 'lucide-react';

const getSeverityConfig = (severity: string) => {
  switch (severity) {
    case 'low':
      return {
        bg: 'bg-slate-700',
        text: 'text-slate-200',
        border: 'border-slate-600',
        icon: Info,
        label: 'Low',
      };
    case 'medium':
      return {
        bg: 'bg-yellow-900',
        text: 'text-yellow-200',
        border: 'border-yellow-700',
        icon: AlertCircle,
        label: 'Medium',
      };
    case 'high':
      return {
        bg: 'bg-orange-900',
        text: 'text-orange-200',
        border: 'border-orange-700',
        icon: AlertTriangle,
        label: 'High',
      };
    case 'critical':
      return {
        bg: 'bg-red-900',
        text: 'text-red-200',
        border: 'border-red-700',
        icon: AlertOctagon,
        label: 'Critical',
        pulse: true,
      };
    default:
      return {
        bg: 'bg-slate-700',
        text: 'text-slate-200',
        border: 'border-slate-600',
        icon: Info,
        label: 'Unknown',
      };
  }
};

export function AlertFeed() {
  const { alerts } = useAlertFeed();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest alert
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [alerts]);

  return (
    <div className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm flex flex-col">
      {/* Label */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          Threat Alerts
        </p>
      </div>

      {/* Scrollable Alert List */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto space-y-2 min-h-96 max-h-96 pr-2"
        style={{
          scrollBehavior: 'smooth',
        }}
      >
        <AnimatePresence mode="popLayout">
          {alerts.length === 0 ? (
            <motion.div
              className="flex items-center justify-center h-full text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-sm">Waiting for alerts...</p>
            </motion.div>
          ) : (
            alerts.map((alert) => {
              const config = getSeverityConfig(alert.severity);
              const IconComponent = config.icon;

              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: -20, x: -20 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  transition={{
                    duration: 0.3,
                    ease: 'easeOut',
                  }}
                  className={`flex gap-3 p-3 rounded-lg border ${config.bg} ${config.border} group`}
                >
                  {/* Icon */}
                  <motion.div
                    className={`flex-shrink-0 mt-0.5 ${
                      config.pulse ? 'animate-pulse' : ''
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${config.text}`} />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    {/* Timestamp and Severity */}
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="text-xs text-slate-400">
                        {alert.timestamp.toLocaleTimeString('en-US', {
                          hour12: false,
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        })}
                      </p>

                      {/* Severity Badge */}
                      <motion.span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${config.bg} ${config.text} border ${config.border} ${
                          config.pulse ? 'animate-pulse' : ''
                        }`}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {config.label}
                      </motion.span>
                    </div>

                    {/* Message and Asset */}
                    <p className={`text-sm font-medium ${config.text} truncate`}>
                      {alert.message}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Asset: <span className="font-semibold">{alert.asset}</span>
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Alert Count Footer */}
      <div className="mt-4 pt-4 border-t border-slate-700/50">
        <p className="text-xs text-slate-400">
          {alerts.length} {alerts.length === 1 ? 'alert' : 'alerts'} (max 20 displayed)
        </p>
      </div>
    </div>
  );
}
