import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DeviceBlockedModal } from "~/components/auth/DeviceBlockedModal";
import { ToastProvider } from "~/lib/toast";
import { Toaster } from "~/components/ui/Toast";

// ── Mocks ────────────────────────────────────────────────────────────────────

vi.mock("~/lib/api", () => ({
  api: {
    submitDeviceTransferRequest: vi.fn(),
  },
  ApiError: class ApiError extends Error {
    status: number;
    code: string;
    constructor(message: string, status = 400, code = "ERROR") {
      super(message);
      this.status = status;
      this.code = code;
    }
  },
}));

vi.mock("~/lib/device", () => ({
  getDeviceIdentity: vi.fn().mockResolvedValue({
    deviceUuid: "device-uuid-123",
    fingerprintHash: "fingerprint-hash-abc",
  }),
}));

vi.mock("~/lib/analytics", () => ({
  AnalyticsEvent: { DEVICE_BLOCKED_SHOWN: "device_blocked_shown" },
  track: vi.fn(),
}));

// Mock motion/react so animations don't block tests
vi.mock("motion/react", () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
      <div {...props}>{children}</div>
    ),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("lucide-react", () => ({
  ShieldAlert: () => <span data-testid="shield-alert-icon" />,
  Mail: () => <span data-testid="mail-icon" />,
  X: () => <span data-testid="close-icon" />,
  Loader2: () => <span data-testid="loader-icon" />,
  CheckCircle: () => <span data-testid="check-circle-icon" />,
  AlertCircle: () => <span data-testid="alert-circle-icon" />,
}));

import { api, ApiError } from "~/lib/api";
import { track } from "~/lib/analytics";

function renderModal(props: Partial<React.ComponentProps<typeof DeviceBlockedModal>> = {}) {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    supportEmail: "support@example.com",
    canSubmitTransferRequest: true,
    transferTicket: "ticket-12345",
    ...props,
  };

  return {
    ...render(
      <ToastProvider>
        <DeviceBlockedModal {...defaultProps} />
        <Toaster />
      </ToastProvider>
    ),
    props: defaultProps,
  };
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe("DeviceBlockedModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders modal header, warning text and support email link", () => {
    renderModal();
    expect(screen.getByText("Device Already Registered")).toBeInTheDocument();
    expect(
      screen.getByText(/Your account is already registered on another device/i)
    ).toBeInTheDocument();
    
    const mailLink = screen.getByRole("link", { name: /support@example.com/i });
    expect(mailLink).toBeInTheDocument();
    expect(mailLink).toHaveAttribute(
      "href",
      "mailto:support@example.com?subject=Device%20Deregistration%20Request"
    );
  });

  it("does not render when isOpen is false", () => {
    renderModal({ isOpen: false });
    expect(screen.queryByText("Device Already Registered")).not.toBeInTheDocument();
  });

  it("tracks DEVICE_BLOCKED_SHOWN analytics event on open", () => {
    renderModal({ isOpen: true, canSubmitTransferRequest: true });
    expect(track).toHaveBeenCalledWith(
      "device_blocked_shown",
      expect.objectContaining({ can_submit_transfer: true })
    );
  });

  it("renders transfer request form when canSubmitTransferRequest is true", () => {
    renderModal({ canSubmitTransferRequest: true });
    expect(screen.getByPlaceholderText(/Briefly explain why you need to switch devices/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Submit transfer request/i })).toBeInTheDocument();
  });

  it("renders pending review message when canSubmitTransferRequest is false", () => {
    renderModal({ canSubmitTransferRequest: false });
    expect(
      screen.getByText(/You already have a transfer request pending review/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText(/Briefly explain why you need to switch devices/i)
    ).not.toBeInTheDocument();
  });

  it("submits transfer request successfully and displays success message", async () => {
    const user = userEvent.setup();
    vi.mocked(api.submitDeviceTransferRequest).mockResolvedValue(undefined);

    renderModal({ canSubmitTransferRequest: true, transferTicket: "ticket-xyz" });

    const textarea = screen.getByPlaceholderText(/Briefly explain why you need to switch devices/i);
    await user.type(textarea, "Bought a new laptop for college.");
    await user.click(screen.getByRole("button", { name: /Submit transfer request/i }));

    await waitFor(() => {
      expect(api.submitDeviceTransferRequest).toHaveBeenCalledWith({
        transferTicket: "ticket-xyz",
        reason: "Bought a new laptop for college.",
        deviceUuid: "device-uuid-123",
        fingerprintHash: "fingerprint-hash-abc",
      });
    });

    await waitFor(() => {
      expect(
        screen.getByText(/Transfer request submitted. Our team will review it and get back to you shortly./i)
      ).toBeInTheDocument();
    });
  });

  it("handles transfer request API error gracefully", async () => {
    const user = userEvent.setup();
    vi.mocked(api.submitDeviceTransferRequest).mockRejectedValue(
      new ApiError("Transfer limit exceeded", 400, "LIMIT_EXCEEDED")
    );

    renderModal({ canSubmitTransferRequest: true });

    const textarea = screen.getByPlaceholderText(/Briefly explain why you need to switch devices/i);
    await user.type(textarea, "Need to use my desktop.");
    await user.click(screen.getByRole("button", { name: /Submit transfer request/i }));

    await waitFor(() => {
      expect(screen.getByText("Transfer limit exceeded")).toBeInTheDocument();
    });
  });
});
