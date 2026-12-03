import { act, screen, within } from '@testing-library/react';
import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import { render } from './entry-server';

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
});

class StillObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
}

test('hydrates the pre-rendered page without mismatches, then shows the visitor\'s own year and shortcut', async () => {
    vi.stubGlobal('navigator', { ...navigator, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' });
    const html = render();

    // The visitor differs from the build machine: a Mac, a later year, and IntersectionObserver support.
    vi.stubGlobal('navigator', { ...navigator, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 15_0)' });
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(__BUILD_YEAR__ + 1, 1, 1));
    vi.stubGlobal('IntersectionObserver', StillObserver);

    const container = document.createElement('div');
    container.innerHTML = html;
    document.body.append(container);
    const recoverable = vi.fn<(error: unknown) => void>();
    const consoleError = vi.spyOn(console, 'error');

    const root = await act(async () => hydrateRoot(container, <StrictMode><App /></StrictMode>, { onRecoverableError: recoverable }));

    expect(recoverable).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(within(screen.getByRole('contentinfo')).getByText(String(__BUILD_YEAR__ + 1))).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ask Copiloteer' })).toHaveTextContent('⌘K');
    expect(container.querySelector('.region-map')).not.toHaveClass('is-live');
    act(() => root.unmount());
});
