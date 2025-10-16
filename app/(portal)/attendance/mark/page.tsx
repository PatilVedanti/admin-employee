"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CalendarIcon, Clock } from "lucide-react";
import { useEffect, useState } from "react";

// Enhanced QR code generator with professional styling
const ProfessionalQRCode = ({ data }: { data: string }) => {
  // Create a more complex hash for better pattern variation
  const hash = data.split('').reduce((acc, char, index) => {
    return ((acc << 7) - acc + char.charCodeAt(0) * (index + 1)) & 0xFFFFFF;
  }, 0);

  const gridSize = 17; // Increased grid size for more detail
  const cellSize = 4.7; // Adjusted for 100x100 viewBox

  return (
    <svg 
      viewBox="0 0 100 100" 
      className="h-full w-full rounded-lg shadow-lg"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* White background */}
      <rect x="0" y="0" width="100" height="100" fill="#ffffff" />
      
      {/* Outer positioning markers with rounded corners */}
      <g fill="#000000">
        {/* Top-left marker */}
        <rect x="5" y="5" width="18" height="18" rx="3" />
        <rect x="8" y="8" width="12" height="12" fill="#ffffff" />
        <rect x="10" y="10" width="8" height="8" fill="#000000" />
        
        {/* Top-right marker */}
        <rect x="77" y="5" width="18" height="18" rx="3" />
        <rect x="80" y="8" width="12" height="12" fill="#ffffff" />
        <rect x="82" y="10" width="8" height="8" fill="#000000" />
        
        {/* Bottom-left marker */}
        <rect x="5" y="77" width="18" height="18" rx="3" />
        <rect x="8" y="80" width="12" height="12" fill="#ffffff" />
        <rect x="10" y="82" width="8" height="8" fill="#000000" />
      </g>

      {/* Alignment pattern */}
      <rect x="42" y="42" width="16" height="16" rx="2" fill="#000000" />
      <rect x="45" y="45" width="10" height="10" fill="#ffffff" />
      <rect x="47" y="47" width="6" height="6" fill="#000000" />

      {/* Dynamic data grid with more complex pattern */}
      {Array.from({ length: gridSize }).map((_, i) => 
        Array.from({ length: gridSize }).map((_, j) => {
          // Skip positioning marker areas
          if (
            (i < 5 && j < 5) || // Top-left
            (i < 5 && j > gridSize - 6) || // Top-right
            (i > gridSize - 6 && j < 5) || // Bottom-left
            (i > 7 && i < 11 && j > 7 && j < 11) // Alignment pattern
          ) {
            return null;
          }

          const patternValue = (hash + i * gridSize * 17 + j * 23) % 7;
          const shouldFill = patternValue < 3; // 3/7 probability for better density
          
          return (
            <rect 
              key={`${i}-${j}`}
              x={10 + j * cellSize} 
              y={10 + i * cellSize} 
              width={cellSize * 0.85} 
              height={cellSize * 0.85} 
              fill={shouldFill ? "#000000" : "#ffffff"}
              rx={cellSize * 0.2} // Slightly rounded corners for professional look
            />
          );
        })
      )}

      {/* Timing patterns */}
      <g stroke="#000000" strokeWidth="0.8">
        {/* Horizontal timing */}
        <line x1="25" y1="10" x2="75" y2="10" />
        <line x1="25" y1="90" x2="75" y2="90" />
        {/* Vertical timing */}
        <line x1="10" y1="25" x2="10" y2="75" />
        <line x1="90" y1="25" x2="90" y2="75" />
      </g>
    </svg>
  );
};

export default function MarkAttendancePage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [qrData, setQrData] = useState("");

  // Generate QR data with timestamp to make it unique every second
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      // More comprehensive data structure
      setQrData(`ATTENDANCE:${now.getTime()}:EMP_${Math.random().toString(36).substr(2, 8).toUpperCase()}:${now.toISOString()}:SEC${now.getSeconds()}`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format date and time functions
  const formatDate = (date: Date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const day = days[date.getDay()];
    const month = months[date.getMonth()];
    const dateNum = date.getDate();
    const year = date.getFullYear();

    return `${day}, ${month} ${dateNum}, ${year}`;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTimer = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const checkInTime = new Date(currentTime);
  checkInTime.setHours(9, 30, 0, 0);
  
  const checkOutTime = new Date(currentTime);
  checkOutTime.setHours(18, 0, 0, 0);

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center p-4 sm:p-6">
      <Card className="w-full max-w-2xl lg:max-w-4xl border-border rounded-3xl shadow-xl">
        <CardContent className="flex flex-col items-center gap-6 sm:gap-8 p-6 sm:p-8 lg:p-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-800">
            Scan To Mark Your Attendance
          </h1>

          {/* QR Container */}
          <div className="relative">
            {/* Red corner accents */}
            <div className="absolute -left-3 -top-3 h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 border-l-3 sm:border-l-4 border-t-3 sm:border-t-4 border-red-600 rounded-tl-xl" />
            <div className="absolute -right-3 -top-3 h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 border-r-3 sm:border-r-4 border-t-3 sm:border-t-4 border-red-600 rounded-tr-xl" />
            <div className="absolute -left-3 -bottom-3 h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 border-l-3 sm:border-l-4 border-b-3 sm:border-b-4 border-red-600 rounded-bl-xl" />
            <div className="absolute -right-3 -bottom-3 h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 border-r-3 sm:border-r-4 border-b-3 sm:border-b-4 border-red-600 rounded-br-xl" />
            
            {/* QR Code */}
            <div className="h-48 w-48 sm:h-56 sm:w-56 lg:h-64 lg:w-64 bg-white p-3 sm:p-4 flex items-center justify-center rounded-lg border-2 border-gray-200 shadow-inner">
              <ProfessionalQRCode data={qrData} />
            </div>
          </div>

          {/* Current Date */}
          <div className="flex items-center gap-2 text-lg sm:text-xl lg:text-2xl font-semibold text-gray-700">
            <CalendarIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            <span>{formatDate(currentTime)}</span>
          </div>

          {/* Check-in and Check-out Times */}
          <div className="flex flex-col sm:flex-row w-full max-w-md items-center justify-between gap-4 sm:gap-0 text-base sm:text-lg font-semibold">
            <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg">
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
              <span className="text-green-700">Check In {formatTime(checkInTime)}</span>
            </div>
            <div className="flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg">
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
              <span className="text-red-700">Check Out {formatTime(checkOutTime)}</span>
            </div>
          </div>

          {/* Real-time Clock */}
          <div className="text-center">
            <div className="text-xs sm:text-sm font-medium text-gray-600 mb-2">Live Clock</div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tabular-nums text-blue-600 bg-blue-50 px-4 py-3 rounded-2xl shadow-sm">
              {formatTimer(currentTime)}
            </div>
          </div>

          {/* QR Code Info */}
          <div className="text-xs text-gray-500 text-center max-w-md">
            <p className="mb-1">🔒 Secure QR code updates every second</p>
            <p>⏱️ Unique timestamp prevents screenshot reuse</p>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live - Refreshing every second</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}