# Commissioned Salvage

- **Type:** Event
- **ID:** `enclave.365`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.365](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.365)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Commissioned Salvage (text key `enclave.365.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_salvager_enclave_disassembly` ([image](https://www.stnewhorizons.org/pictures/salvager_enclave_disassembly.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

A courier barge has arrived from the \[salvager_enclave_country.GetName\], carrying various blueprints and a small consignment of resources. All were reclaimed from debris salvage.

The pilot of this barge spoke little, other than to express polite thanks for our custom. The handover was treated with a great deal of solemnity.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"salvager_enclave_salvage_commission_active"*

## Options (4)

1. A job well done.
2. Sympathetic fools.
3. Curious.
4. Hail them! We have more debris they could handle.

## Option 1 of 4: A job well done.

Button text key: `enclave.365.a`

### Shows if

The option is only shown if:

- Is not a Gestalt Consciousness
- **None of these:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has valid civic: **Barbaric Despoilers**

## Option 2 of 4: Sympathetic fools.

Button text key: `enclave.365.b`

### Shows if

The option is only shown if:

- Is not a Gestalt Consciousness
- Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has valid civic: **Barbaric Despoilers**

## Option 3 of 4: Curious.

Button text key: `CURIOUS`

### Shows if

The option is only shown if:

- Is a Gestalt Consciousness

## Option 4 of 4: Hail them! We have more debris they could handle.

Button text key: `enclave.365.d`

### Shows if

The option is only shown if:

- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 20
- **Count Available Debris:**
  - Count: more than 0

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.340](https://www.stnewhorizons.org/ai/events/enclave.340.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`)

## After Effects

Executed after the player has picked an option (whichever it is):

- *We will receive:*
- **If the following is true:**
  - Set variable *"salvage_commission_debris_taken"* = \[object Object\]
- **Then do:**
  - Gain Engineering Research +800
  - Gain Alloys +140
- **Otherwise, if:**
  - Set variable *"salvage_commission_debris_taken"* = 2
- **Then do:**
  - Gain Engineering Research +500
  - Gain Alloys +90
- **Otherwise:**
  - Gain Engineering Research +350
  - Gain Minerals +130

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        check_variable = {
            which = salvage_commission_debris_taken
            value > 2
        }
    }
    add_resource = {
        engineering_research = 800
    }
    add_resource = {
        alloys = 140
    }
}
```

## Triggered By (1)

Events that fire this event:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`) - via option 2 "It's a deal!"

## Triggers (1)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`) - from option 4

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`)
- depth 3: [Commissioned Salvage](https://www.stnewhorizons.org/ai/events/enclave.365.md) (`enclave.365`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
