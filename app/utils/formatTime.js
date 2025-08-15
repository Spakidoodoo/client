// src/utils/formatTime.js

/**
 * Format time in seconds to MM:SS or HH:MM:SS format
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
export const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds) || seconds < 0) {
    return '0:00';
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

/**
 * Parse duration string (MM:SS or HH:MM:SS) to seconds
 * @param {string} durationString - Duration in string format
 * @returns {number} Duration in seconds
 */
export const parseDuration = (durationString) => {
  if (!durationString || typeof durationString !== 'string') {
    return 0;
  }

  const parts = durationString.split(':').map(part => parseInt(part, 10));
  
  if (parts.length === 2) {
    // MM:SS format
    const [minutes, seconds] = parts;
    return (minutes * 60) + seconds;
  } else if (parts.length === 3) {
    // HH:MM:SS format
    const [hours, minutes, seconds] = parts;
    return (hours * 3600) + (minutes * 60) + seconds;
  }

  return 0;
};

/**
 * Format file size in bytes to human readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size string
 */
export const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Format play count to human readable format (1.2K, 1.5M, etc.)
 * @param {number} count - Play count number
 * @returns {string} Formatted count string
 */
export const formatPlayCount = (count) => {
  if (!count || count === 0) return '0';

  const suffixes = ['', 'K', 'M', 'B'];
  let suffixIndex = 0;
  let formattedCount = count;

  while (formattedCount >= 1000 && suffixIndex < suffixes.length - 1) {
    formattedCount /= 1000;
    suffixIndex++;
  }

  // Format to 1 decimal place if needed
  if (formattedCount >= 10) {
    return Math.floor(formattedCount) + suffixes[suffixIndex];
  } else if (formattedCount >= 1) {
    return parseFloat(formattedCount.toFixed(1)) + suffixes[suffixIndex];
  } else {
    return count.toString();
  }
};