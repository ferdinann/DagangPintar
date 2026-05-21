import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useAnalyticsData } from './useAnalyticsData';
import { mockGeminiData } from '../../../utils/mockGeminiData';

describe('useAnalyticsData Hook', () => {
  it('should initialize with default states', () => {
    const { result } = renderHook(() => useAnalyticsData());
    expect(result.current.data).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should set data when processData is called with no arg', async () => {
    const { result } = renderHook(() => useAnalyticsData());
    
    // Call the function
    await act(async () => {
      await result.current.processData();
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.data).toEqual(mockGeminiData);
  });

  it('should reset data properly', async () => {
    const { result } = renderHook(() => useAnalyticsData());
    
    await act(async () => {
      await result.current.processData();
    });

    expect(result.current.data).not.toBeNull();

    act(() => {
      result.current.resetData();
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();
  });
});
