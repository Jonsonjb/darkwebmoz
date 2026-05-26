// Custom, non-blocking silent notification manager
// Completely replaces thread-blocking native browser alerts

export interface NotifyPayload {
  title?: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
}

export const notify = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info', title?: string) => {
  const event = new CustomEvent<NotifyPayload>('kuvona_notify', {
    detail: { message, type, title }
  });
  window.dispatchEvent(event);
};

export const customConfirm = (message: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const event = new CustomEvent('kuvona_confirm', {
      detail: {
        message,
        callback: (result: boolean) => resolve(result)
      }
    });
    window.dispatchEvent(event);
  });
};
