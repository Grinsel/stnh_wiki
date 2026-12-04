# Antimatter disposal breakthrough

- **Type:** Event
- **ID:** `STH_malon_flavour.100`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.100](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Antimatter disposal breakthrough (text key `STH_malon_flavour.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Our scientists have been working tireless for a means of disposing of the theta radiation that is produced as a waste material from our antimatter technology and after many years of trying they have made a significant breakthrough.

At significant cost we can invest in this new technology and apply it to our waste management processes to enable us to remove this harmful situation.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set
- **None of these:**
  - Country flag *"malon_waste_disposal"* is set
  - Country flag *"malon_waste_disposal_rejected"* is set
- **For any owned leader where:**
  - Has trait **Malon Waste Collector**

## Options (3)

1. Begin the process.
2. Reject the idea.
3. Ask again later.

## Option 1 of 3: Begin the process.

Button text key: `STH_malon_flavour.100.a`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Physics Research
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Engineering Research
    - Value: at least 5000
  - **Resource Stockpile Compare:**
    - Resource: Society Research
    - Value: at least 1000

### Effects

- **Add Stored Research:**
  - Type: Society
  - `amount = -1000`
- **Add Stored Research:**
  - Type: Engineering
  - `amount = -5000`
- **Add Stored Research:**
  - Type: Physics
  - `amount = -1000`
- **Enable special project:**
  - Name: Waste Collection
  - Location: Root.Capital Scope

## Option 2 of 3: Reject the idea.

Button text key: `STH_malon_flavour.100.b`

### Effects

- Set country flag *"malon_waste_disposal_rejected"*

### Flags set

`malon_waste_disposal_rejected`

## Option 3 of 3: Ask again later.

Button text key: `STH_malon_flavour.100.c`

### Effects

- Trigger event [STH_malon_flavour.100](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.100.md) after 3600 days

### Triggers events

- [Antimatter disposal breakthrough](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.100.md) (`STH_malon_flavour.100`)

## Triggered By (1)

Events that fire this event:

- [Antimatter disposal breakthrough](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.100.md) (`STH_malon_flavour.100`) - via option 3 "Ask again later."

## Triggers (1)

Events this event fires:

- [Antimatter disposal breakthrough](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.100.md) (`STH_malon_flavour.100`) - from option 3

## Flags set by this event

`malon_waste_disposal_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
