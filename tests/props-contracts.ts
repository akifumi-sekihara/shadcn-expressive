import type { ComponentProps } from "react";

import type * as N_alert_dialog from "@/fixtures/nova/ui/alert-dialog";
import type * as N_badge from "@/fixtures/nova/ui/badge";
import type * as N_button from "@/fixtures/nova/ui/button";
import type * as N_button_group from "@/fixtures/nova/ui/button-group";
import type * as N_card from "@/fixtures/nova/ui/card";
import type * as N_checkbox from "@/fixtures/nova/ui/checkbox";
import type * as N_combobox from "@/fixtures/nova/ui/combobox";
import type * as N_dialog from "@/fixtures/nova/ui/dialog";
import type * as N_dropdown_menu from "@/fixtures/nova/ui/dropdown-menu";
import type * as N_input from "@/fixtures/nova/ui/input";
import type * as N_input_group from "@/fixtures/nova/ui/input-group";
import type * as N_popover from "@/fixtures/nova/ui/popover";
import type * as N_progress from "@/fixtures/nova/ui/progress";
import type * as N_radio_group from "@/fixtures/nova/ui/radio-group";
import type * as N_select from "@/fixtures/nova/ui/select";
import type * as N_separator from "@/fixtures/nova/ui/separator";
import type * as N_sheet from "@/fixtures/nova/ui/sheet";
import type * as N_slider from "@/fixtures/nova/ui/slider";
import type * as N_spinner from "@/fixtures/nova/ui/spinner";
import type * as N_switch from "@/fixtures/nova/ui/switch";
import type * as N_tabs from "@/fixtures/nova/ui/tabs";
import type * as N_textarea from "@/fixtures/nova/ui/textarea";
import type * as N_toast from "@/fixtures/nova/ui/toast";
import type * as N_toggle from "@/fixtures/nova/ui/toggle";
import type * as N_toggle_group from "@/fixtures/nova/ui/toggle-group";
import type * as N_tooltip from "@/fixtures/nova/ui/tooltip";
import type * as M_alert_dialog from "@/registry/ui/alert-dialog";
import type * as M_badge from "@/registry/ui/badge";
import type * as M_button from "@/registry/ui/button";
import type * as M_button_group from "@/registry/ui/button-group";
import type * as M_card from "@/registry/ui/card";
import type * as M_checkbox from "@/registry/ui/checkbox";
import type * as M_combobox from "@/registry/ui/combobox";
import type * as M_dialog from "@/registry/ui/dialog";
import type * as M_dropdown_menu from "@/registry/ui/dropdown-menu";
import type * as M_input from "@/registry/ui/input";
import type * as M_input_group from "@/registry/ui/input-group";
import type * as M_popover from "@/registry/ui/popover";
import type * as M_progress from "@/registry/ui/progress";
import type * as M_radio_group from "@/registry/ui/radio-group";
import type * as M_select from "@/registry/ui/select";
import type * as M_separator from "@/registry/ui/separator";
import type * as M_sheet from "@/registry/ui/sheet";
import type * as M_slider from "@/registry/ui/slider";
import type * as M_spinner from "@/registry/ui/spinner";
import type * as M_switch from "@/registry/ui/switch";
import type * as M_tabs from "@/registry/ui/tabs";
import type * as M_textarea from "@/registry/ui/textarea";
import type * as M_toast from "@/registry/ui/toast";
import type * as M_toggle from "@/registry/ui/toggle";
import type * as M_toggle_group from "@/registry/ui/toggle-group";
import type * as M_tooltip from "@/registry/ui/tooltip";

type Assert<T extends true> = T;
type Compatible<A, B> = [A] extends [B]
  ? [B] extends [A]
    ? true
    : false
  : false;
export type CheckButton = Assert<
  Compatible<
    ComponentProps<typeof M_button.Button>,
    ComponentProps<typeof N_button.Button>
  >
>;
export type CheckButtonGroup = Assert<
  Compatible<
    ComponentProps<typeof M_button_group.ButtonGroup>,
    ComponentProps<typeof N_button_group.ButtonGroup>
  >
>;
export type CheckButtonGroupSeparator = Assert<
  Compatible<
    ComponentProps<typeof M_button_group.ButtonGroupSeparator>,
    ComponentProps<typeof N_button_group.ButtonGroupSeparator>
  >
>;
export type CheckButtonGroupText = Assert<
  Compatible<
    ComponentProps<typeof M_button_group.ButtonGroupText>,
    ComponentProps<typeof N_button_group.ButtonGroupText>
  >
>;
export type CheckToggle = Assert<
  Compatible<
    ComponentProps<typeof M_toggle.Toggle>,
    ComponentProps<typeof N_toggle.Toggle>
  >
>;
export type CheckToggleGroup = Assert<
  Compatible<
    ComponentProps<typeof M_toggle_group.ToggleGroup>,
    ComponentProps<typeof N_toggle_group.ToggleGroup>
  >
>;
export type CheckToggleGroupItem = Assert<
  Compatible<
    ComponentProps<typeof M_toggle_group.ToggleGroupItem>,
    ComponentProps<typeof N_toggle_group.ToggleGroupItem>
  >
>;
export type CheckInput = Assert<
  Compatible<
    ComponentProps<typeof M_input.Input>,
    ComponentProps<typeof N_input.Input>
  >
>;
export type CheckTextarea = Assert<
  Compatible<
    ComponentProps<typeof M_textarea.Textarea>,
    ComponentProps<typeof N_textarea.Textarea>
  >
>;
export type CheckInputGroup = Assert<
  Compatible<
    ComponentProps<typeof M_input_group.InputGroup>,
    ComponentProps<typeof N_input_group.InputGroup>
  >
>;
export type CheckInputGroupAddon = Assert<
  Compatible<
    ComponentProps<typeof M_input_group.InputGroupAddon>,
    ComponentProps<typeof N_input_group.InputGroupAddon>
  >
>;
export type CheckInputGroupButton = Assert<
  Compatible<
    ComponentProps<typeof M_input_group.InputGroupButton>,
    ComponentProps<typeof N_input_group.InputGroupButton>
  >
>;
export type CheckInputGroupText = Assert<
  Compatible<
    ComponentProps<typeof M_input_group.InputGroupText>,
    ComponentProps<typeof N_input_group.InputGroupText>
  >
>;
export type CheckInputGroupInput = Assert<
  Compatible<
    ComponentProps<typeof M_input_group.InputGroupInput>,
    ComponentProps<typeof N_input_group.InputGroupInput>
  >
>;
export type CheckInputGroupTextarea = Assert<
  Compatible<
    ComponentProps<typeof M_input_group.InputGroupTextarea>,
    ComponentProps<typeof N_input_group.InputGroupTextarea>
  >
>;
export type CheckCheckbox = Assert<
  Compatible<
    ComponentProps<typeof M_checkbox.Checkbox>,
    ComponentProps<typeof N_checkbox.Checkbox>
  >
>;
export type CheckRadioGroup = Assert<
  Compatible<
    ComponentProps<typeof M_radio_group.RadioGroup>,
    ComponentProps<typeof N_radio_group.RadioGroup>
  >
>;
export type CheckRadioGroupItem = Assert<
  Compatible<
    ComponentProps<typeof M_radio_group.RadioGroupItem>,
    ComponentProps<typeof N_radio_group.RadioGroupItem>
  >
>;
export type CheckSwitch = Assert<
  Compatible<
    ComponentProps<typeof M_switch.Switch>,
    ComponentProps<typeof N_switch.Switch>
  >
>;
export type CheckSelect = Assert<
  Compatible<
    ComponentProps<typeof M_select.Select>,
    ComponentProps<typeof N_select.Select>
  >
>;
export type CheckSelectContent = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectContent>,
    ComponentProps<typeof N_select.SelectContent>
  >
>;
export type CheckSelectGroup = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectGroup>,
    ComponentProps<typeof N_select.SelectGroup>
  >
>;
export type CheckSelectItem = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectItem>,
    ComponentProps<typeof N_select.SelectItem>
  >
>;
export type CheckSelectLabel = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectLabel>,
    ComponentProps<typeof N_select.SelectLabel>
  >
>;
export type CheckSelectScrollDownButton = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectScrollDownButton>,
    ComponentProps<typeof N_select.SelectScrollDownButton>
  >
>;
export type CheckSelectScrollUpButton = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectScrollUpButton>,
    ComponentProps<typeof N_select.SelectScrollUpButton>
  >
>;
export type CheckSelectSeparator = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectSeparator>,
    ComponentProps<typeof N_select.SelectSeparator>
  >
>;
export type CheckSelectTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectTrigger>,
    ComponentProps<typeof N_select.SelectTrigger>
  >
>;
export type CheckSelectValue = Assert<
  Compatible<
    ComponentProps<typeof M_select.SelectValue>,
    ComponentProps<typeof N_select.SelectValue>
  >
>;
export type CheckCombobox = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.Combobox>,
    ComponentProps<typeof N_combobox.Combobox>
  >
>;
export type CheckComboboxInput = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxInput>,
    ComponentProps<typeof N_combobox.ComboboxInput>
  >
>;
export type CheckComboboxContent = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxContent>,
    ComponentProps<typeof N_combobox.ComboboxContent>
  >
>;
export type CheckComboboxList = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxList>,
    ComponentProps<typeof N_combobox.ComboboxList>
  >
>;
export type CheckComboboxItem = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxItem>,
    ComponentProps<typeof N_combobox.ComboboxItem>
  >
>;
export type CheckComboboxGroup = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxGroup>,
    ComponentProps<typeof N_combobox.ComboboxGroup>
  >
>;
export type CheckComboboxLabel = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxLabel>,
    ComponentProps<typeof N_combobox.ComboboxLabel>
  >
>;
export type CheckComboboxCollection = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxCollection>,
    ComponentProps<typeof N_combobox.ComboboxCollection>
  >
>;
export type CheckComboboxEmpty = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxEmpty>,
    ComponentProps<typeof N_combobox.ComboboxEmpty>
  >
>;
export type CheckComboboxSeparator = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxSeparator>,
    ComponentProps<typeof N_combobox.ComboboxSeparator>
  >
>;
export type CheckComboboxChips = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxChips>,
    ComponentProps<typeof N_combobox.ComboboxChips>
  >
>;
export type CheckComboboxChip = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxChip>,
    ComponentProps<typeof N_combobox.ComboboxChip>
  >
>;
export type CheckComboboxChipsInput = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxChipsInput>,
    ComponentProps<typeof N_combobox.ComboboxChipsInput>
  >
>;
export type CheckComboboxTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxTrigger>,
    ComponentProps<typeof N_combobox.ComboboxTrigger>
  >
>;
export type CheckComboboxValue = Assert<
  Compatible<
    ComponentProps<typeof M_combobox.ComboboxValue>,
    ComponentProps<typeof N_combobox.ComboboxValue>
  >
>;
export type CheckSlider = Assert<
  Compatible<
    ComponentProps<typeof M_slider.Slider>,
    ComponentProps<typeof N_slider.Slider>
  >
>;
export type CheckCard = Assert<
  Compatible<
    ComponentProps<typeof M_card.Card>,
    ComponentProps<typeof N_card.Card>
  >
>;
export type CheckCardHeader = Assert<
  Compatible<
    ComponentProps<typeof M_card.CardHeader>,
    ComponentProps<typeof N_card.CardHeader>
  >
>;
export type CheckCardFooter = Assert<
  Compatible<
    ComponentProps<typeof M_card.CardFooter>,
    ComponentProps<typeof N_card.CardFooter>
  >
>;
export type CheckCardTitle = Assert<
  Compatible<
    ComponentProps<typeof M_card.CardTitle>,
    ComponentProps<typeof N_card.CardTitle>
  >
>;
export type CheckCardAction = Assert<
  Compatible<
    ComponentProps<typeof M_card.CardAction>,
    ComponentProps<typeof N_card.CardAction>
  >
>;
export type CheckCardDescription = Assert<
  Compatible<
    ComponentProps<typeof M_card.CardDescription>,
    ComponentProps<typeof N_card.CardDescription>
  >
>;
export type CheckCardContent = Assert<
  Compatible<
    ComponentProps<typeof M_card.CardContent>,
    ComponentProps<typeof N_card.CardContent>
  >
>;
export type CheckBadge = Assert<
  Compatible<
    ComponentProps<typeof M_badge.Badge>,
    ComponentProps<typeof N_badge.Badge>
  >
>;
export type CheckSeparator = Assert<
  Compatible<
    ComponentProps<typeof M_separator.Separator>,
    ComponentProps<typeof N_separator.Separator>
  >
>;
export type CheckTabs = Assert<
  Compatible<
    ComponentProps<typeof M_tabs.Tabs>,
    ComponentProps<typeof N_tabs.Tabs>
  >
>;
export type CheckTabsList = Assert<
  Compatible<
    ComponentProps<typeof M_tabs.TabsList>,
    ComponentProps<typeof N_tabs.TabsList>
  >
>;
export type CheckTabsTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_tabs.TabsTrigger>,
    ComponentProps<typeof N_tabs.TabsTrigger>
  >
>;
export type CheckTabsContent = Assert<
  Compatible<
    ComponentProps<typeof M_tabs.TabsContent>,
    ComponentProps<typeof N_tabs.TabsContent>
  >
>;
export type CheckDialog = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.Dialog>,
    ComponentProps<typeof N_dialog.Dialog>
  >
>;
export type CheckDialogClose = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogClose>,
    ComponentProps<typeof N_dialog.DialogClose>
  >
>;
export type CheckDialogContent = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogContent>,
    ComponentProps<typeof N_dialog.DialogContent>
  >
>;
export type CheckDialogDescription = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogDescription>,
    ComponentProps<typeof N_dialog.DialogDescription>
  >
>;
export type CheckDialogFooter = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogFooter>,
    ComponentProps<typeof N_dialog.DialogFooter>
  >
>;
export type CheckDialogHeader = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogHeader>,
    ComponentProps<typeof N_dialog.DialogHeader>
  >
>;
export type CheckDialogOverlay = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogOverlay>,
    ComponentProps<typeof N_dialog.DialogOverlay>
  >
>;
export type CheckDialogPortal = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogPortal>,
    ComponentProps<typeof N_dialog.DialogPortal>
  >
>;
export type CheckDialogTitle = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogTitle>,
    ComponentProps<typeof N_dialog.DialogTitle>
  >
>;
export type CheckDialogTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_dialog.DialogTrigger>,
    ComponentProps<typeof N_dialog.DialogTrigger>
  >
>;
export type CheckAlertDialog = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialog>,
    ComponentProps<typeof N_alert_dialog.AlertDialog>
  >
>;
export type CheckAlertDialogAction = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogAction>,
    ComponentProps<typeof N_alert_dialog.AlertDialogAction>
  >
>;
export type CheckAlertDialogCancel = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogCancel>,
    ComponentProps<typeof N_alert_dialog.AlertDialogCancel>
  >
>;
export type CheckAlertDialogContent = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogContent>,
    ComponentProps<typeof N_alert_dialog.AlertDialogContent>
  >
>;
export type CheckAlertDialogDescription = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogDescription>,
    ComponentProps<typeof N_alert_dialog.AlertDialogDescription>
  >
>;
export type CheckAlertDialogFooter = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogFooter>,
    ComponentProps<typeof N_alert_dialog.AlertDialogFooter>
  >
>;
export type CheckAlertDialogHeader = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogHeader>,
    ComponentProps<typeof N_alert_dialog.AlertDialogHeader>
  >
>;
export type CheckAlertDialogMedia = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogMedia>,
    ComponentProps<typeof N_alert_dialog.AlertDialogMedia>
  >
>;
export type CheckAlertDialogOverlay = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogOverlay>,
    ComponentProps<typeof N_alert_dialog.AlertDialogOverlay>
  >
>;
export type CheckAlertDialogPortal = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogPortal>,
    ComponentProps<typeof N_alert_dialog.AlertDialogPortal>
  >
>;
export type CheckAlertDialogTitle = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogTitle>,
    ComponentProps<typeof N_alert_dialog.AlertDialogTitle>
  >
>;
export type CheckAlertDialogTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_alert_dialog.AlertDialogTrigger>,
    ComponentProps<typeof N_alert_dialog.AlertDialogTrigger>
  >
>;
export type CheckPopover = Assert<
  Compatible<
    ComponentProps<typeof M_popover.Popover>,
    ComponentProps<typeof N_popover.Popover>
  >
>;
export type CheckPopoverContent = Assert<
  Compatible<
    ComponentProps<typeof M_popover.PopoverContent>,
    ComponentProps<typeof N_popover.PopoverContent>
  >
>;
export type CheckPopoverDescription = Assert<
  Compatible<
    ComponentProps<typeof M_popover.PopoverDescription>,
    ComponentProps<typeof N_popover.PopoverDescription>
  >
>;
export type CheckPopoverHeader = Assert<
  Compatible<
    ComponentProps<typeof M_popover.PopoverHeader>,
    ComponentProps<typeof N_popover.PopoverHeader>
  >
>;
export type CheckPopoverTitle = Assert<
  Compatible<
    ComponentProps<typeof M_popover.PopoverTitle>,
    ComponentProps<typeof N_popover.PopoverTitle>
  >
>;
export type CheckPopoverTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_popover.PopoverTrigger>,
    ComponentProps<typeof N_popover.PopoverTrigger>
  >
>;
export type CheckDropdownMenu = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenu>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenu>
  >
>;
export type CheckDropdownMenuPortal = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuPortal>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuPortal>
  >
>;
export type CheckDropdownMenuTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuTrigger>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuTrigger>
  >
>;
export type CheckDropdownMenuContent = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuContent>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuContent>
  >
>;
export type CheckDropdownMenuGroup = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuGroup>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuGroup>
  >
>;
export type CheckDropdownMenuLabel = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuLabel>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuLabel>
  >
>;
export type CheckDropdownMenuItem = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuItem>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuItem>
  >
>;
export type CheckDropdownMenuCheckboxItem = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuCheckboxItem>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuCheckboxItem>
  >
>;
export type CheckDropdownMenuRadioGroup = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuRadioGroup>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuRadioGroup>
  >
>;
export type CheckDropdownMenuRadioItem = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuRadioItem>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuRadioItem>
  >
>;
export type CheckDropdownMenuSeparator = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuSeparator>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuSeparator>
  >
>;
export type CheckDropdownMenuShortcut = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuShortcut>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuShortcut>
  >
>;
export type CheckDropdownMenuSub = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuSub>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuSub>
  >
>;
export type CheckDropdownMenuSubTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuSubTrigger>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuSubTrigger>
  >
>;
export type CheckDropdownMenuSubContent = Assert<
  Compatible<
    ComponentProps<typeof M_dropdown_menu.DropdownMenuSubContent>,
    ComponentProps<typeof N_dropdown_menu.DropdownMenuSubContent>
  >
>;
export type CheckTooltip = Assert<
  Compatible<
    ComponentProps<typeof M_tooltip.Tooltip>,
    ComponentProps<typeof N_tooltip.Tooltip>
  >
>;
export type CheckTooltipTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_tooltip.TooltipTrigger>,
    ComponentProps<typeof N_tooltip.TooltipTrigger>
  >
>;
export type CheckTooltipContent = Assert<
  Compatible<
    ComponentProps<typeof M_tooltip.TooltipContent>,
    ComponentProps<typeof N_tooltip.TooltipContent>
  >
>;
export type CheckTooltipProvider = Assert<
  Compatible<
    ComponentProps<typeof M_tooltip.TooltipProvider>,
    ComponentProps<typeof N_tooltip.TooltipProvider>
  >
>;
export type CheckSheet = Assert<
  Compatible<
    ComponentProps<typeof M_sheet.Sheet>,
    ComponentProps<typeof N_sheet.Sheet>
  >
>;
export type CheckSheetTrigger = Assert<
  Compatible<
    ComponentProps<typeof M_sheet.SheetTrigger>,
    ComponentProps<typeof N_sheet.SheetTrigger>
  >
>;
export type CheckSheetClose = Assert<
  Compatible<
    ComponentProps<typeof M_sheet.SheetClose>,
    ComponentProps<typeof N_sheet.SheetClose>
  >
>;
export type CheckSheetContent = Assert<
  Compatible<
    ComponentProps<typeof M_sheet.SheetContent>,
    ComponentProps<typeof N_sheet.SheetContent>
  >
>;
export type CheckSheetHeader = Assert<
  Compatible<
    ComponentProps<typeof M_sheet.SheetHeader>,
    ComponentProps<typeof N_sheet.SheetHeader>
  >
>;
export type CheckSheetFooter = Assert<
  Compatible<
    ComponentProps<typeof M_sheet.SheetFooter>,
    ComponentProps<typeof N_sheet.SheetFooter>
  >
>;
export type CheckSheetTitle = Assert<
  Compatible<
    ComponentProps<typeof M_sheet.SheetTitle>,
    ComponentProps<typeof N_sheet.SheetTitle>
  >
>;
export type CheckSheetDescription = Assert<
  Compatible<
    ComponentProps<typeof M_sheet.SheetDescription>,
    ComponentProps<typeof N_sheet.SheetDescription>
  >
>;
export type CheckProgress = Assert<
  Compatible<
    ComponentProps<typeof M_progress.Progress>,
    ComponentProps<typeof N_progress.Progress>
  >
>;
export type CheckProgressTrack = Assert<
  Compatible<
    ComponentProps<typeof M_progress.ProgressTrack>,
    ComponentProps<typeof N_progress.ProgressTrack>
  >
>;
export type CheckProgressIndicator = Assert<
  Compatible<
    ComponentProps<typeof M_progress.ProgressIndicator>,
    ComponentProps<typeof N_progress.ProgressIndicator>
  >
>;
export type CheckProgressLabel = Assert<
  Compatible<
    ComponentProps<typeof M_progress.ProgressLabel>,
    ComponentProps<typeof N_progress.ProgressLabel>
  >
>;
export type CheckProgressValue = Assert<
  Compatible<
    ComponentProps<typeof M_progress.ProgressValue>,
    ComponentProps<typeof N_progress.ProgressValue>
  >
>;
export type CheckSpinner = Assert<
  Compatible<
    ComponentProps<typeof M_spinner.Spinner>,
    ComponentProps<typeof N_spinner.Spinner>
  >
>;
export type CheckToaster = Assert<
  Compatible<
    ComponentProps<typeof M_toast.Toaster>,
    ComponentProps<typeof N_toast.Toaster>
  >
>;
export type CheckToast = Assert<
  Compatible<
    ComponentProps<typeof M_toast.Toast>,
    ComponentProps<typeof N_toast.Toast>
  >
>;
export type CheckToastAction = Assert<
  Compatible<
    ComponentProps<typeof M_toast.ToastAction>,
    ComponentProps<typeof N_toast.ToastAction>
  >
>;
export type CheckToastClose = Assert<
  Compatible<
    ComponentProps<typeof M_toast.ToastClose>,
    ComponentProps<typeof N_toast.ToastClose>
  >
>;
export type CheckToastContent = Assert<
  Compatible<
    ComponentProps<typeof M_toast.ToastContent>,
    ComponentProps<typeof N_toast.ToastContent>
  >
>;
export type CheckToastDescription = Assert<
  Compatible<
    ComponentProps<typeof M_toast.ToastDescription>,
    ComponentProps<typeof N_toast.ToastDescription>
  >
>;
export type CheckToastPortal = Assert<
  Compatible<
    ComponentProps<typeof M_toast.ToastPortal>,
    ComponentProps<typeof N_toast.ToastPortal>
  >
>;
export type CheckToastProvider = Assert<
  Compatible<
    ComponentProps<typeof M_toast.ToastProvider>,
    ComponentProps<typeof N_toast.ToastProvider>
  >
>;
export type CheckToastTitle = Assert<
  Compatible<
    ComponentProps<typeof M_toast.ToastTitle>,
    ComponentProps<typeof N_toast.ToastTitle>
  >
>;
export type CheckToastViewport = Assert<
  Compatible<
    ComponentProps<typeof M_toast.ToastViewport>,
    ComponentProps<typeof N_toast.ToastViewport>
  >
>;
