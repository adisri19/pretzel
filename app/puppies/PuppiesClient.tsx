'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { puppies, goneHomePuppies } from '@/data/puppies';
import { TeddyMascot } from '@/components/TeddyMascot/TeddyMascot';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import styles from './Puppies.module.css';

const BLOB_VARIANTS = [
  {
    wash: 'M96.73 50.00C96.38 52.37 95.89 54.67 95.32 56.94C94.75 59.21 94.09 61.43 93.30 63.61C92.50 65.78 91.61 67.93 90.55 69.98C89.49 72.04 88.29 74.06 86.92 75.94C85.55 77.83 84.00 79.63 82.33 81.27C80.66 82.92 78.82 84.44 76.90 85.81C74.98 87.18 72.93 88.41 70.82 89.52C68.71 90.62 66.51 91.60 64.26 92.44C62.01 93.29 59.68 94.03 57.30 94.59C54.92 95.15 52.47 95.59 50.00 95.80C47.53 96.01 44.98 96.06 42.49 95.83C40.01 95.61 37.47 95.15 35.07 94.45C32.66 93.75 30.28 92.78 28.07 91.64C25.85 90.49 23.73 89.09 21.76 87.60C19.78 86.10 17.95 84.41 16.22 82.67C14.49 80.93 12.89 79.06 11.38 77.13C9.88 75.20 8.47 73.19 7.20 71.09C5.94 68.99 4.75 66.79 3.81 64.52C2.87 62.24 2.04 59.84 1.54 57.42C1.04 55.00 0.76 52.47 0.80 50.00C0.85 47.53 1.20 45.00 1.80 42.62C2.41 40.23 3.35 37.87 4.43 35.68C5.52 33.49 6.89 31.41 8.32 29.46C9.74 27.51 11.35 25.71 12.99 24.00C14.63 22.28 16.37 20.70 18.15 19.19C19.93 17.69 21.77 16.27 23.68 14.97C25.60 13.66 27.58 12.43 29.64 11.36C31.71 10.28 33.86 9.31 36.06 8.52C38.27 7.73 40.57 7.08 42.89 6.60C45.22 6.13 47.60 5.82 50.00 5.65C52.40 5.49 54.83 5.48 57.27 5.61C59.71 5.74 62.18 6.00 64.64 6.43C67.10 6.86 69.60 7.41 72.03 8.19C74.46 8.97 76.92 9.91 79.21 11.11C81.50 12.31 83.78 13.74 85.77 15.41C87.76 17.07 89.62 19.01 91.15 21.09C92.67 23.16 93.94 25.51 94.90 27.87C95.86 30.23 96.50 32.78 96.91 35.26C97.32 37.74 97.41 40.29 97.38 42.74C97.35 45.20 97.07 47.63 96.73 50.00Z',
    line: 'M99.83 50.00C99.55 52.49 99.05 54.95 98.42 57.34C97.79 59.73 96.99 62.07 96.05 64.32C95.11 66.58 94.02 68.78 92.77 70.86C91.52 72.94 90.10 74.95 88.55 76.81C87.00 78.67 85.27 80.42 83.45 82.02C81.63 83.61 79.66 85.07 77.63 86.40C75.60 87.73 73.47 88.91 71.29 89.99C69.11 91.07 66.86 92.02 64.55 92.86C62.24 93.70 59.88 94.45 57.45 95.03C55.03 95.61 52.52 96.09 50.00 96.33C47.48 96.57 44.87 96.67 42.31 96.48C39.75 96.29 37.14 95.88 34.65 95.21C32.17 94.54 29.70 93.59 27.40 92.45C25.11 91.31 22.91 89.90 20.87 88.38C18.83 86.86 16.94 85.12 15.18 83.33C13.42 81.53 11.80 79.60 10.30 77.61C8.79 75.62 7.40 73.54 6.15 71.38C4.90 69.23 3.75 66.99 2.80 64.68C1.86 62.37 1.04 59.95 0.50 57.50C-0.04 55.06 -0.39 52.51 -0.44 50.00C-0.48 47.49 -0.26 44.92 0.23 42.45C0.71 39.99 1.50 37.53 2.48 35.22C3.45 32.91 4.70 30.67 6.07 28.58C7.44 26.48 9.02 24.50 10.68 22.65C12.34 20.80 14.14 19.08 16.03 17.48C17.91 15.89 19.91 14.41 21.98 13.09C24.06 11.77 26.24 10.57 28.48 9.57C30.72 8.56 33.06 7.71 35.42 7.06C37.79 6.41 40.23 5.95 42.66 5.64C45.09 5.34 47.56 5.24 50.00 5.25C52.44 5.26 54.89 5.44 57.33 5.71C59.77 5.98 62.20 6.36 64.64 6.87C67.08 7.38 69.53 7.98 71.95 8.76C74.37 9.55 76.83 10.44 79.16 11.58C81.50 12.72 83.84 14.03 85.95 15.59C88.06 17.15 90.09 18.95 91.81 20.92C93.53 22.90 95.06 25.13 96.26 27.44C97.47 29.74 98.38 32.26 99.03 34.75C99.67 37.25 100.00 39.86 100.13 42.40C100.27 44.94 100.12 47.51 99.83 50.00Z',
    retrace:
      'M37.52 95.79C36.56 95.50 33.64 94.73 31.77 94.02C29.89 93.32 28.03 92.51 26.25 91.57C24.47 90.62 22.73 89.55 21.11 88.37C19.48 87.18 17.92 85.86 16.48 84.45C15.03 83.05 13.69 81.52 12.45 79.93C11.21 78.35 10.07 76.66 9.03 74.94C7.99 73.22 7.06 71.43 6.21 69.61C5.36 67.78 4.60 65.91 3.94 64.00C3.29 62.10 2.71 60.14 2.25 58.17C1.80 56.19 1.43 54.17 1.22 52.13C1.00 50.10 0.89 48.02 0.95 45.97C1.01 43.91 1.20 41.82 1.56 39.79C1.91 37.75 2.43 35.71 3.09 33.75C3.75 31.78 4.57 29.84 5.50 27.98C6.43 26.13 7.51 24.33 8.67 22.60C9.83 20.88 11.11 19.23 12.46 17.64C13.81 16.06 15.25 14.54 16.76 13.09C18.27 11.65 19.85 10.27 21.51 8.98C23.18 7.69 24.91 6.46 26.73 5.36C28.54 4.26 30.44 3.24 32.40 2.39C34.36 1.55 36.41 0.81 38.49 0.28C40.57 -0.24 42.72 -0.61 44.86 -0.77C47.00 -0.92 49.18 -0.88 51.30 -0.65C53.43 -0.42 55.55 0.03 57.58 0.61C59.62 1.20 61.61 1.99 63.50 2.86C65.40 3.74 67.21 4.78 68.95 5.86C70.69 6.94 72.33 8.14 73.92 9.36C75.51 10.58 77.01 11.86 78.47 13.18C79.94 14.50 81.98 16.58 82.68 17.26',
    washOffset: '-4.0% 4.9%',
    washColor: '#f2be6b',
    tilt: '0.36deg',
  },
  {
    wash: 'M97.21 50.00C96.99 52.45 96.57 54.90 95.94 57.24C95.32 59.57 94.46 61.88 93.45 64.04C92.44 66.20 91.20 68.27 89.87 70.20C88.55 72.14 87.03 73.93 85.49 75.64C83.95 77.35 82.30 78.92 80.64 80.46C78.97 82.00 77.26 83.45 75.49 84.89C73.72 86.32 71.93 87.72 70.01 89.05C68.10 90.38 66.12 91.71 64.00 92.85C61.89 93.99 59.64 95.09 57.31 95.90C54.98 96.70 52.49 97.35 50.00 97.66C47.51 97.97 44.90 98.02 42.39 97.77C39.88 97.51 37.33 96.93 34.92 96.14C32.52 95.35 30.17 94.24 27.96 93.01C25.75 91.78 23.65 90.31 21.69 88.75C19.72 87.19 17.86 85.47 16.15 83.66C14.43 81.85 12.83 79.91 11.40 77.89C9.97 75.86 8.67 73.71 7.59 71.49C6.51 69.26 5.61 66.92 4.95 64.56C4.29 62.19 3.85 59.73 3.63 57.30C3.41 54.88 3.44 52.41 3.62 50.00C3.81 47.59 4.22 45.20 4.73 42.87C5.25 40.54 5.93 38.25 6.72 36.02C7.51 33.78 8.41 31.59 9.46 29.46C10.51 27.34 11.67 25.24 13.01 23.28C14.34 21.31 15.83 19.39 17.49 17.67C19.14 15.95 20.99 14.34 22.94 12.97C24.89 11.59 27.04 10.41 29.21 9.43C31.38 8.45 33.69 7.71 35.98 7.10C38.27 6.50 40.62 6.11 42.96 5.80C45.30 5.49 47.64 5.33 50.00 5.24C52.36 5.15 54.73 5.15 57.13 5.27C59.52 5.39 61.96 5.58 64.38 5.99C66.81 6.39 69.29 6.91 71.67 7.71C74.05 8.51 76.46 9.51 78.66 10.78C80.86 12.04 83.01 13.58 84.90 15.30C86.78 17.03 88.51 19.03 89.98 21.12C91.45 23.21 92.69 25.52 93.71 27.85C94.73 30.19 95.51 32.65 96.10 35.10C96.70 37.56 97.07 40.08 97.25 42.56C97.44 45.04 97.43 47.55 97.21 50.00Z',
    line: 'M97.64 50.00C97.77 52.46 97.79 54.94 97.64 57.43C97.48 59.92 97.20 62.46 96.68 64.94C96.15 67.42 95.46 69.94 94.48 72.32C93.51 74.70 92.29 77.07 90.83 79.21C89.37 81.36 87.63 83.40 85.74 85.19C83.84 86.98 81.69 88.59 79.48 89.96C77.26 91.32 74.86 92.46 72.46 93.40C70.05 94.35 67.54 95.06 65.05 95.61C62.56 96.16 60.02 96.52 57.51 96.70C55.00 96.89 52.48 96.90 50.00 96.72C47.52 96.54 45.05 96.18 42.66 95.64C40.27 95.09 37.91 94.35 35.66 93.45C33.41 92.56 31.24 91.46 29.16 90.27C27.09 89.08 25.12 87.72 23.22 86.30C21.32 84.88 19.51 83.35 17.76 81.75C16.00 80.15 14.30 78.49 12.68 76.71C11.05 74.93 9.44 73.08 7.99 71.08C6.53 69.09 5.11 66.98 3.94 64.74C2.78 62.50 1.71 60.10 0.98 57.65C0.26 55.19 -0.26 52.58 -0.43 50.00C-0.60 47.42 -0.46 44.75 -0.05 42.19C0.37 39.64 1.13 37.07 2.07 34.66C3.01 32.25 4.25 29.91 5.60 27.72C6.95 25.53 8.52 23.45 10.18 21.51C11.83 19.56 13.63 17.73 15.52 16.04C17.41 14.36 19.41 12.78 21.51 11.38C23.61 9.98 25.82 8.71 28.09 7.66C30.37 6.61 32.77 5.72 35.18 5.07C37.59 4.41 40.09 3.96 42.56 3.71C45.03 3.46 47.54 3.44 50.00 3.56C52.46 3.67 54.92 3.99 57.33 4.43C59.74 4.87 62.12 5.45 64.46 6.17C66.80 6.89 69.11 7.73 71.35 8.74C73.58 9.75 75.80 10.89 77.87 12.22C79.94 13.56 81.96 15.06 83.78 16.73C85.59 18.41 87.29 20.28 88.76 22.27C90.23 24.25 91.51 26.42 92.59 28.63C93.67 30.84 94.53 33.18 95.24 35.52C95.95 37.87 96.46 40.28 96.86 42.69C97.26 45.10 97.51 47.54 97.64 50.00Z',
    retrace:
      'M82.45 14.80C83.33 15.61 86.07 17.93 87.74 19.67C89.40 21.41 90.99 23.29 92.44 25.26C93.90 27.24 95.28 29.34 96.47 31.54C97.66 33.75 98.76 36.08 99.59 38.49C100.43 40.89 101.11 43.43 101.48 45.98C101.85 48.52 101.98 51.18 101.81 53.75C101.63 56.32 101.15 58.93 100.42 61.40C99.69 63.86 98.64 66.28 97.45 68.52C96.25 70.77 94.77 72.89 93.23 74.86C91.70 76.84 89.97 78.65 88.22 80.36C86.48 82.07 84.63 83.63 82.76 85.12C80.88 86.60 78.96 87.98 76.98 89.27C75.00 90.55 72.98 91.76 70.89 92.82C68.79 93.87 66.63 94.85 64.41 95.62C62.19 96.39 59.89 97.03 57.58 97.45C55.26 97.87 52.88 98.10 50.52 98.14C48.17 98.17 45.78 97.99 43.45 97.65C41.11 97.31 38.79 96.76 36.53 96.10C34.26 95.43 32.03 94.60 29.87 93.65C27.70 92.70 25.56 91.62 23.51 90.40C21.46 89.18 19.45 87.83 17.56 86.33C15.68 84.83 13.85 83.18 12.21 81.39C10.57 79.59 9.03 77.63 7.71 75.57C6.39 73.51 5.24 71.28 4.30 69.01C3.36 66.74 2.63 64.34 2.07 61.95C1.51 59.55 1.17 57.08 0.96 54.63C0.74 52.18 0.71 49.71 0.80 47.24C0.89 44.78 1.11 42.31 1.49 39.86C1.87 37.41 2.80 33.76 3.07 32.54',
    washOffset: '4.2% -3.4%',
    washColor: '#f9cdbf',
    tilt: '-0.85deg',
  },
  {
    wash: 'M97.63 50.00C97.69 52.59 97.48 55.28 96.99 57.81C96.49 60.35 95.66 62.89 94.63 65.22C93.60 67.56 92.25 69.79 90.81 71.83C89.37 73.87 87.69 75.73 86.00 77.46C84.31 79.19 82.49 80.74 80.68 82.21C78.86 83.67 77.00 85.01 75.11 86.28C73.21 87.54 71.30 88.73 69.32 89.81C67.34 90.89 65.32 91.90 63.23 92.75C61.14 93.59 58.98 94.34 56.77 94.88C54.57 95.42 52.29 95.81 50.00 96.01C47.71 96.20 45.38 96.21 43.05 96.05C40.73 95.89 38.38 95.54 36.06 95.03C33.74 94.52 31.41 93.86 29.13 93.00C26.85 92.14 24.56 91.12 22.40 89.88C20.23 88.64 18.07 87.21 16.14 85.55C14.20 83.89 12.34 81.99 10.78 79.91C9.23 77.84 7.85 75.51 6.80 73.11C5.75 70.71 4.98 68.10 4.48 65.53C3.98 62.96 3.81 60.27 3.81 57.68C3.80 55.09 4.09 52.50 4.46 50.00C4.82 47.50 5.39 45.06 6.00 42.68C6.62 40.31 7.34 37.99 8.15 35.72C8.96 33.45 9.84 31.22 10.86 29.06C11.89 26.91 13.00 24.77 14.30 22.77C15.60 20.77 17.04 18.83 18.64 17.07C20.23 15.32 22.01 13.69 23.88 12.26C25.76 10.84 27.79 9.59 29.87 8.52C31.94 7.45 34.13 6.57 36.33 5.84C38.53 5.10 40.80 4.54 43.08 4.10C45.35 3.67 47.67 3.37 50.00 3.24C52.33 3.11 54.70 3.11 57.04 3.33C59.38 3.55 61.77 3.94 64.06 4.57C66.36 5.20 68.65 6.06 70.81 7.12C72.97 8.19 75.06 9.51 77.01 10.98C78.95 12.44 80.77 14.14 82.46 15.92C84.15 17.70 85.70 19.65 87.15 21.67C88.59 23.68 89.91 25.81 91.11 28.01C92.31 30.21 93.42 32.50 94.35 34.87C95.27 37.25 96.09 39.72 96.64 42.25C97.18 44.77 97.57 47.41 97.63 50.00Z',
    line: 'M97.79 50.00C98.07 52.37 98.18 54.83 98.02 57.24C97.86 59.66 97.46 62.12 96.83 64.49C96.20 66.86 95.31 69.23 94.25 71.48C93.19 73.73 91.89 75.92 90.45 77.99C89.01 80.06 87.37 82.06 85.59 83.90C83.81 85.74 81.86 87.49 79.78 89.04C77.69 90.58 75.43 92.00 73.09 93.16C70.74 94.32 68.22 95.29 65.69 95.99C63.15 96.70 60.49 97.15 57.88 97.37C55.26 97.59 52.59 97.53 50.00 97.31C47.41 97.09 44.84 96.61 42.34 96.04C39.85 95.46 37.42 94.70 35.04 93.85C32.67 92.99 30.35 92.02 28.11 90.93C25.86 89.83 23.65 88.63 21.57 87.28C19.48 85.92 17.43 84.43 15.59 82.78C13.74 81.12 11.98 79.30 10.48 77.35C8.98 75.39 7.66 73.26 6.59 71.07C5.52 68.88 4.69 66.54 4.07 64.21C3.45 61.89 3.08 59.48 2.85 57.11C2.63 54.74 2.61 52.36 2.69 50.00C2.77 47.64 3.00 45.30 3.35 42.96C3.69 40.63 4.13 38.30 4.75 36.00C5.36 33.69 6.09 31.38 7.03 29.14C7.96 26.91 9.06 24.67 10.38 22.58C11.69 20.48 13.21 18.44 14.91 16.58C16.61 14.71 18.52 12.96 20.56 11.40C22.59 9.84 24.82 8.44 27.12 7.22C29.41 6.00 31.85 4.95 34.34 4.09C36.83 3.24 39.42 2.54 42.03 2.07C44.64 1.60 47.34 1.31 50.00 1.28C52.66 1.25 55.39 1.44 58.00 1.91C60.61 2.37 63.23 3.11 65.66 4.08C68.10 5.05 70.46 6.33 72.60 7.74C74.75 9.16 76.74 10.85 78.54 12.58C80.35 14.32 81.94 16.24 83.43 18.16C84.92 20.07 86.22 22.07 87.47 24.07C88.72 26.06 89.85 28.08 90.92 30.14C92.00 32.20 93.01 34.26 93.91 36.41C94.81 38.56 95.66 40.75 96.30 43.01C96.95 45.28 97.50 47.63 97.79 50.00Z',
    retrace:
      'M7.84 28.46C8.31 27.38 9.54 24.10 10.64 22.00C11.75 19.90 12.99 17.79 14.46 15.86C15.93 13.93 17.60 12.06 19.44 10.43C21.27 8.79 23.34 7.30 25.49 6.06C27.64 4.82 29.99 3.79 32.35 2.98C34.71 2.17 37.20 1.61 39.66 1.20C42.12 0.80 44.64 0.61 47.12 0.56C49.61 0.51 52.11 0.63 54.57 0.88C57.03 1.14 59.49 1.54 61.89 2.10C64.30 2.66 66.70 3.36 68.99 4.25C71.29 5.14 73.57 6.20 75.69 7.44C77.81 8.67 79.86 10.11 81.73 11.68C83.60 13.25 85.34 15.02 86.90 16.87C88.47 18.73 89.86 20.74 91.10 22.79C92.34 24.84 93.41 27.00 94.34 29.18C95.28 31.36 96.06 33.60 96.71 35.86C97.36 38.12 97.88 40.43 98.24 42.74C98.59 45.06 98.82 47.42 98.83 49.76C98.85 52.09 98.71 54.47 98.35 56.78C97.99 59.09 97.42 61.40 96.66 63.61C95.90 65.82 94.91 67.98 93.79 70.02C92.67 72.06 91.34 74.01 89.93 75.86C88.53 77.70 86.97 79.43 85.37 81.10C83.76 82.76 82.07 84.33 80.32 85.85C78.57 87.38 76.76 88.84 74.86 90.24C72.95 91.63 70.99 93.00 68.90 94.22C66.82 95.45 64.63 96.63 62.34 97.59C60.06 98.54 57.63 99.39 55.17 99.95C52.71 100.50 48.84 100.77 47.57 100.94',
    washOffset: '-3.5% -3.2%',
    washColor: '#cfe5f6',
    tilt: '0.72deg',
  },
];

const BREED_CHIPS = ['all', 'Maltipoo', 'Poodle', 'Pomeranian', 'Cavapoo', 'Shih Tzu'];

export function PuppiesClient() {
  const router = useRouter();

  const [originFilter, setOriginFilter] = useState<'all' | 'local' | 'imported'>('all');
  const [breedFilter, setBreedFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const qOrigin = params.get('origin');
      const qBreed = params.get('breed');
      setOriginFilter(qOrigin === 'local' || qOrigin === 'imported' ? qOrigin : 'all');
      setBreedFilter(qBreed || 'all');
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const setOriginAndSync = (val: 'all' | 'local' | 'imported') => {
    setOriginFilter(val);
    const params = new URLSearchParams(window.location.search);
    if (val === 'all') params.delete('origin');
    else params.set('origin', val);
    const qs = params.toString();
    router.replace(qs ? `/puppies?${qs}` : '/puppies', { scroll: false });
  };

  const setBreedAndSync = (val: string) => {
    setBreedFilter(val);
    const params = new URLSearchParams(window.location.search);
    if (val === 'all') params.delete('breed');
    else params.set('breed', val);
    const qs = params.toString();
    router.replace(qs ? `/puppies?${qs}` : '/puppies', { scroll: false });
  };

  const resetFilters = () => {
    setOriginFilter('all');
    setBreedFilter('all');
    setGenderFilter('all');
    router.replace('/puppies', { scroll: false });
  };

  const filtered = puppies.filter((pup) => {
    if (originFilter !== 'all' && pup.origin !== originFilter) return false;
    if (
      breedFilter !== 'all' &&
      !pup.breed.toLowerCase().includes(breedFilter.toLowerCase()) &&
      !pup.displayName.toLowerCase().includes(breedFilter.toLowerCase())
    ) {
      return false;
    }
    if (genderFilter !== 'all' && pup.gender !== genderFilter && pup.gender !== 'both') {
      return false;
    }
    return true;
  });

  const gonePreview = goneHomePuppies.slice(0, 5);

  return (
    <div data-page="pups" className={`tp-page ${styles.page}`}>
      <section aria-labelledby="pups-title" className={`tp-sketchbook ${styles.sketchbook}`}>
        <div className={`gutter ${styles.inner}`}>
          <div className={`tp-sketchbook__head ${styles.head}`}>
            <div className={styles.words}>
              <p className="font-scrawl text-toffee-ink" data-reveal="true">
                from Teddy&apos;s sketchbook
              </p>
              <h1 id="pups-title" className={`font-plush text-giant ${styles.title}`} data-reveal="true">
                Available puppies
                <svg aria-hidden="true" viewBox="0 0 400 24" preserveAspectRatio="none" className={styles.underline}>
                  <path d="M4 15c40-9 70 5 112-2s70-9 112 0 74 8 116-1 38-4 52 1" pathLength={1} />
                </svg>
              </h1>
              <p className={`text-lede ${styles.lede}`} data-reveal="true">
                Every listing shows real photos of the actual puppy. Open a profile
                to see them all, then ask us about them on WhatsApp.
              </p>
            </div>

            <div className={styles.selfPortrait} data-reveal="true">
              <TeddyMascot pose="sit" facing="left" label="Teddy, the TeddyPups puppy" />
              <span className={`font-scrawl ${styles.selfCaption}`}>self-portrait</span>
            </div>
          </div>

          {/* Taped sketchpad filters */}
          <div className={`tp-sketchpad ${styles.sketchpad}`}>
            <div className={styles.filterGroup}>
              <span className={`font-scrawl ${styles.filterLabel}`}>Where</span>
              <div className={styles.chipRow}>
                {[
                  { key: 'all', label: 'All puppies' },
                  { key: 'local', label: 'Dubai showroom' },
                  { key: 'imported', label: 'Imported for you' },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={originFilter === opt.key}
                    onClick={() => setOriginAndSync(opt.key as 'all' | 'local' | 'imported')}
                    className={`tp-sticker-chip ${styles.chipBtn}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <span className={`font-scrawl ${styles.filterLabel}`}>Breed</span>
              <div className={styles.chipRow}>
                {BREED_CHIPS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    aria-pressed={breedFilter.toLowerCase() === b.toLowerCase()}
                    onClick={() => setBreedAndSync(b)}
                    className={`tp-sticker-chip ${styles.chipBtn}`}
                  >
                    {b === 'all' ? 'All breeds' : b}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterBottom}>
              <div className={styles.chipRow}>
                {[
                  { key: 'all', label: 'All' },
                  { key: 'male', label: 'Boy' },
                  { key: 'female', label: 'Girl' },
                ].map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    aria-pressed={genderFilter === g.key}
                    onClick={() => setGenderFilter(g.key as 'all' | 'male' | 'female')}
                    className={`tp-sticker-chip ${styles.chipBtn}`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              <span className={`font-scrawl ${styles.countLabel}`}>
                Showing {filtered.length} {filtered.length === 1 ? 'puppy' : 'puppies'}
              </span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className={`tp-paper ${styles.emptyState}`}>
              <p className="font-plush text-big">Ask about Dubai showroom arrivals</p>
              <p className={styles.emptyText}>
                Our local Dubai showroom availability updates daily — chat with us on
                WhatsApp for pups currently in Downtown Dubai, or explore all {puppies.length}{' '}
                available listings right now.
              </p>
              <div className={styles.emptyActions}>
                <button type="button" onClick={resetFilters} className="btn btn-primary">
                  Show all available puppies
                </button>
                <WhatsAppButton label="Ask about showroom pups" variant="whatsapp" />
              </div>
            </div>
          ) : (
            <ul className={`tp-sketches ${styles.sketches}`}>
              {filtered.map((pup, idx) => {
                const blob = BLOB_VARIANTS[idx % BLOB_VARIANTS.length];
                const maskUrl = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='${encodeURIComponent(
                  blob.line
                )}'/%3E%3C/svg%3E")`;
                const meta = [pup.breed !== pup.displayName ? pup.breed : '', pup.genderLabel, pup.age]
                  .filter(Boolean)
                  .join(' · ');

                return (
                  <li key={pup.slug}>
                    <Link
                      href={`/puppies/${pup.slug}`}
                      className={`tp-sketch ${styles.sketch}`}
                      data-reveal="true"
                      style={
                        {
                          '--tilt': blob.tilt,
                          '--d': `${(idx % 6) * 60}ms`,
                          '--wash': blob.washColor,
                        } as React.CSSProperties
                      }
                    >
                      <span className={styles.frame}>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 100 100"
                          className={styles.wash}
                          style={{ translate: blob.washOffset }}
                        >
                          <path d={blob.wash} />
                        </svg>

                        <span
                          className={styles.photo}
                          style={{
                            maskImage: maskUrl,
                            WebkitMaskImage: maskUrl,
                          }}
                        >
                          <Image
                            src={pup.image}
                            alt={pup.alt}
                            fill
                            loading={idx < 4 ? undefined : 'lazy'}
                            priority={idx < 2}
                            sizes="(min-width: 1536px) 17rem, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
                            style={{
                              objectFit: 'cover',
                              objectPosition: `${pup.imgPosition.x} ${pup.imgPosition.y}`,
                              backgroundColor: pup.imgBgColor,
                            }}
                          />
                        </span>

                        <svg aria-hidden="true" viewBox="0 0 100 100" className={styles.ink}>
                          <path d={blob.line} pathLength={1} className={styles.inkLine} />
                          <path
                            d={blob.retrace}
                            pathLength={1}
                            className={`${styles.inkLine} ${styles.inkRetrace}`}
                          />
                          {idx % 2 === 0 ? (
                            <>
                              <g transform="translate(-7.0 64.1) rotate(-9) scale(0.85)">
                                <g className={styles.doodle}>
                                  <path
                                    d="M0 0c1.6-.6 2.4 1.4.8 2.6-2 1.4-4.6-.4-4-3 .7-3 4.8-3.8 6.8-1.2 2.4 3-0.2 7.4-3.8 7.2"
                                    fill="none"
                                    stroke="#c2622b"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </g>
                              </g>
                              <g transform="translate(6.7 16.0) rotate(-10) scale(0.95)">
                                <g className={styles.doodle}>
                                  <path
                                    d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z"
                                    transform="scale(.17) translate(-32 -34)"
                                    fill="#d4893f"
                                    opacity="0.85"
                                  />
                                </g>
                              </g>
                            </>
                          ) : (
                            <>
                              <g transform="translate(0.9 21.4) rotate(-16) scale(0.86)">
                                <g className={styles.doodle}>
                                  <path
                                    d="M-5 -5l4 2M-6 0h5M-5 5l4 -2"
                                    fill="none"
                                    stroke="#a24a1a"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </g>
                              </g>
                              <g transform="translate(104.3 72.7) rotate(12) scale(0.97)">
                                <g className={styles.doodle}>
                                  <path
                                    d="M0 -6c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6z"
                                    fill="none"
                                    stroke="#c2622b"
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </g>
                              </g>
                            </>
                          )}
                        </svg>

                        <span className={`font-scrawl ${styles.sticker}`}>Available</span>
                        {pup.hasVideo && (
                          <span className={styles.videoBadge}>▶ video</span>
                        )}
                      </span>

                      <span className={`font-plush ${styles.name}`}>{pup.displayName}</span>
                      <span className={styles.meta}>{meta}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* Already gone home strip */}
      <section aria-labelledby="gone-title" className={`tp-gone-strip ${styles.goneStrip}`}>
        <div className={`gutter ${styles.goneInner}`}>
          <div className={styles.goneHead} data-reveal="true">
            <h2 id="gone-title" className="font-plush text-big">
              Already gone home
            </h2>
            <p className={styles.goneSub}>These puppies have found their families.</p>
            <Link href="/gone-home" className={`btn btn-primary ${styles.goneBtn}`}>
              See the puppies who&apos;ve gone home
            </Link>
          </div>

          <ul className={styles.goneRow} aria-label="Some puppies who have gone home">
            {gonePreview.map((pup, idx) => {
              const blob = BLOB_VARIANTS[idx % BLOB_VARIANTS.length];
              const maskUrl = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='${encodeURIComponent(
                blob.line
              )}'/%3E%3C/svg%3E")`;
              return (
                <li key={pup.slug}>
                  <Link
                    href={`/puppies/${pup.slug}`}
                    className={`tp-sketch ${styles.sketch} ${styles.sketchSmall}`}
                    data-reveal="true"
                    style={
                      {
                        '--tilt': `${idx % 2 === 0 ? -0.6 : 0.7}deg`,
                        '--d': `${idx * 60}ms`,
                        '--wash': '#f9cdbf',
                      } as React.CSSProperties
                    }
                  >
                    <span className={styles.frame}>
                      <svg aria-hidden="true" viewBox="0 0 100 100" className={styles.wash}>
                        <path d={blob.wash} />
                      </svg>
                      <span
                        className={`${styles.photo} ${styles.gonePhoto}`}
                        style={{
                          maskImage: maskUrl,
                          WebkitMaskImage: maskUrl,
                        }}
                      >
                        <Image
                          src={pup.image}
                          alt={pup.alt}
                          fill
                          loading="lazy"
                          sizes="9rem"
                          style={{
                            objectFit: 'cover',
                            objectPosition: `${pup.imgPosition.x} ${pup.imgPosition.y}`,
                            backgroundColor: pup.imgBgColor,
                          }}
                        />
                      </span>
                      <svg aria-hidden="true" viewBox="0 0 100 100" className={styles.ink}>
                        <path d={blob.line} pathLength={1} className={styles.inkLine} />
                      </svg>
                      <span className={`font-scrawl ${styles.sticker} ${styles.stickerHome}`}>
                        gone home ♥
                      </span>
                    </span>
                    <span className={`font-plush ${styles.name}`}>{pup.displayName}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
