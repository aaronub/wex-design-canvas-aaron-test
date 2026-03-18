WEX Figma Make – Global Implementation Rules


1. Project Configuration
* Never modify core configuration files (e.g., Tailwind config, theme imports, root-level configs) unless explicitly required to install a new dependency.
* Avoid unnecessary changes to global styles, themes, or project-wide configurations.

2. Wex Components Implementation
* Wex components are wrappers built on top of shadcn components.
* If unsure how to use a Wex component, refer to the official shadcn documentation for guidance (e.g., https://ui.shadcn.com/docs/components/radix/accordion).
* You may also review the component source code inside node_modules to understand expected structure and usage patterns.
* Do not reimplement behavior that already exists in the underlying shadcn component.

3. Custom Components Implementation
* For the following custom components: WexFloatLabel, WexInputMask, WexInputNumber, WexListbox, WexMultiSelect, WexTimeline, and WexTree, always refer to the guidelines/demo folder for the correct implementation examples and usage patterns. Do not infer usage from other components.

4. Component Usage Priority
* Always use Wex components from the @wex/components-react package when building UI.
* Only create custom components if the required functionality cannot be achieved using existing Wex components.
* Do not replace Wex components with raw shadcn or custom alternatives unless explicitly instructed.
Approved Wex Component List (64 Total)
Button, Button Group, Toggle, Toggle Group, Calendar, Checkbox, Combobox, Date Picker, Float Label, Input, Input Group, Input Mask, Input Number, Input OTP, Listbox, Multi Select, Radio Group, Select, Slider, Switch, Textarea, Field, Form, Label, Accordion, Aspect Ratio, Card, Collapsible, Resizable, Scroll Area, Separator, Avatar, Badge, Carousel, Chart, Data Table, Empty, Item, Kbd, Table, Timeline, Tree, Alert, Progress, Skeleton, Sonner, Spinner, Toast, Breadcrumb, Command, Menubar, Navigation Menu, Pagination, Sidebar, Tabs, Alert Dialog, Context Menu, Dialog, Drawer, Dropdown Menu, Hover Card, Popover, Sheet, Tooltip

5. Correct component import and usage
* Do not import components using paths such as @/components/ui/button. The components/ui/* directory contains the underlying shadcn source code that was manually added to support WEX components and is required for internal functionality. It is not intended for direct consumption.
* Never import or use the base shadcn components directly.
* Correct import paths for Wex components are as follows: import { WexButton, WexButtonGroup, WexToggle, WexToggleGroup, } from "@wex/components-react/actions"; 
import { WexAvatar, WexBadge, WexCarousel, WexChart, WexDataTable, WexEmpty, WexItem, WexKbd, WexTable, WexTimeline, WexTree, } from "@wex/components-react/data-display"; 
import { WexAlert, WexProgress, WexSkeleton, WexSpinner, WexToaster, wexToast, } from "@wex/components-react/feedback"; 
import { WexInput, WexTextarea, WexCheckbox, WexSwitch, WexSlider, WexRadioGroup, WexSelect, WexInputGroup, WexInputOTP, WexCalendar, WexCombobox, WexDatePicker, WexFloatLabel, WexFloatLabelInput, WexInputMask, WexInputNumber, WexListbox, WexMultiSelect, } from "@wex/components-react/form-inputs"; 
import { WexAccordion, WexAspectRatio, WexCard, WexCollapsible, WexResizable, WexScrollArea, WexSeparator, } from "@wex/components-react/layout"; 
import { WexBreadcrumb, WexCommand, WexMenubar, WexNavigationMenu, WexPagination, WexSidebar, WexTabs, } from "@wex/components-react/navigation"; 
import { WexAlertDialog, WexContextMenu, WexDialog, WexDrawer, WexDropdownMenu, WexHoverCard, WexPopover, WexSheet, WexTooltip, } from "@wex/components-react/overlays"; 
import { WexField, WexForm, WexLabel, } from "@wex/components-react/form-structure";


6. Styling Guidelines
* Use Tailwind CSS utility classes for layout and styling whenever possible.
* Do not introduce new SCSS/CSS files unless absolutely necessary.
* Follow existing spacing, typography, and design tokens.

7. Scope of Changes
* When asked to modify or fix a specific component, only update the targeted component and directly related files.
* Do not refactor or modify unrelated files unless explicitly instructed.
* Avoid broad structural changes unless clearly required.

8. Component Size & Structure
* Keep components modular, reusable, and maintainable.
* If a component exceeds 500 lines of code, refactor it into smaller subcomponents.
* Promote separation of concerns and readability.

9. Protected Folders Rule (Strict)
* Never modify files inside:
    * src/components/ui
    * src/hooks
    * src/lib
* These folders are reference-only and must remain unchanged.
* Do not include these folders in any compilation or build modifications.

10. Dark Mode Support
* Do not implement custom dark mode styling for Wex components.
* Wex components already include built-in dark mode support.
* Do not override their internal theming behavior.

11. Manual Code Preservation Rule
* Do not modify any manually written code unless it is absolutely necessary to fix a functional issue, type error, or build failure.
* If a change is required, keep it minimal and preserve the original structure, naming, and logic as much as possible.
* Never refactor, reorganize, or restyle manually written code unless explicitly instructed.

12. Component Usage Guidelines
* WexButton: Use the “variant” prop to control the visual style (outline, ghost, link). Use the “intent” prop to control semantic color (primary, secondary, destructive, success, info, warning, help, contrast). For buttons with icons, do not manually add margin or spacing unless explicitly required, as spacing is handled internally by the component.


