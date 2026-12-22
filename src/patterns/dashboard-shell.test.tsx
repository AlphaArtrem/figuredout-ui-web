import userEvent from "@testing-library/user-event"
import { fireEvent, render, screen, within } from "@testing-library/react"
import { DashboardShell } from "./dashboard-shell.js"

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "orders", label: "Orders" },
  { id: "disabled", label: "Disabled", disabled: true },
]

describe("DashboardShell", () => {
  it("renders navigation with active state and optional slots", () => {
    render(
      <DashboardShell
        title="Workspace"
        subtitle="Paper mode"
        activeItemId="orders"
        navItems={navItems}
        actions={<button type="button">Refresh</button>}
        status={<span>System online</span>}
        footer={<span>Signed in</span>}
      >
        <div>Dashboard content</div>
      </DashboardShell>,
    )

    expect(screen.getAllByText("Workspace").length).toBeGreaterThan(0)
    expect(screen.getByText("Dashboard content")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Orders" })).toHaveAttribute("aria-current", "page")
    expect(screen.getByRole("button", { name: "Refresh" })).toBeInTheDocument()
    expect(screen.getAllByText("System online").length).toBeGreaterThan(0)
    expect(screen.getAllByText("Signed in").length).toBeGreaterThan(0)
  })

  it("names the app in the bar at every width, and keeps status with the sidebar title", () => {
    render(
      <DashboardShell
        title="Workspace"
        subtitle="Paper mode"
        navItems={navItems}
        status={<span>System online</span>}
      >
        <div>Dashboard content</div>
      </DashboardShell>,
    )

    const bar = screen.getByRole("banner")
    expect(within(bar).getByText("Workspace")).toBeInTheDocument()
    expect(within(bar).getByText("Paper mode")).toBeInTheDocument()
    expect(within(bar).queryByText("System online")).not.toBeInTheDocument()

    expect(within(screen.getByRole("complementary")).getByText("System online")).toBeInTheDocument()
    expect(within(screen.getByRole("complementary")).queryByText("Paper mode")).not.toBeInTheDocument()
  })

  it("calls selection callback for enabled navigation items only", async () => {
    const user = userEvent.setup()
    const onNavItemSelect = vi.fn()

    render(
      <DashboardShell
        title="Workspace"
        activeItemId="overview"
        navItems={navItems}
        onNavItemSelect={onNavItemSelect}
      >
        <div>Dashboard content</div>
      </DashboardShell>,
    )

    await user.click(screen.getByRole("button", { name: "Orders" }))
    await user.click(screen.getByRole("button", { name: "Disabled" }))

    expect(onNavItemSelect).toHaveBeenCalledTimes(1)
    expect(onNavItemSelect).toHaveBeenCalledWith("orders")
  })

  it("opens mobile navigation and closes it from overlay and Escape", async () => {
    const user = userEvent.setup()

    render(
      <DashboardShell title="Workspace" navItems={navItems}>
        <div>Dashboard content</div>
      </DashboardShell>,
    )

    await user.click(screen.getByRole("button", { name: "Open navigation" }))
    expect(screen.getByRole("button", { name: "Close navigation overlay" })).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Close navigation overlay" }))
    expect(screen.queryByRole("button", { name: "Close navigation overlay" })).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Open navigation" }))
    fireEvent.keyDown(document, { key: "Escape" })
    expect(screen.queryByRole("button", { name: "Close navigation overlay" })).not.toBeInTheDocument()
  })

  /* The top bar and the sidebar header used to be min-h-14 and min-h-16, so
   * their bottom hairlines sat 8px apart. jsdom does not lay out, so this pins
   * the contract that makes them meet: both take the one shared height. */
  it("gives the top bar and the sidebar header the same shell bar height", () => {
    render(
      <DashboardShell title="Workspace" navItems={navItems}>
        <div>Dashboard content</div>
      </DashboardShell>,
    )

    const bar = screen.getByRole("banner")
    const sidebarHeader = within(screen.getByRole("complementary")).getByText("Workspace").closest(".border-b")

    expect(bar).toHaveClass("h-shell-bar")
    expect(sidebarHeader).toHaveClass("h-shell-bar")
  })
})

/* The package draws no left accent borders: the active item is its fill and colour. */
describe("DashboardShell active item", () => {
  it("draws no leading-edge bar", () => {
    render(
      <DashboardShell title="Workspace" activeItemId="orders" navItems={navItems}>
        <div>Dashboard content</div>
      </DashboardShell>,
    )
    const active = screen.getByRole("button", { name: "Orders" })
    expect(active.className).toContain("bg-primary-soft")
    expect(active.className).not.toMatch(/inset_\d+px_0/)
  })
})
