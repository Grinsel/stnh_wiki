# Eye of the Needle

- **Type:** Event
- **ID:** `STH_distress_call_event.2030`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2030](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Eye of the Needle (text key `STH_distress_call_event.2030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

Several decades ago a science vessel encountered a wormhole leading to the Delta Quadrant where the Starfleet vessel Voyager was stranded. A temporal instability in the wormhole meant that the two ends were separated by nearly half a century.

The \[Root.GetName\] promised to convey a number of messages from the Voyager crew to Starfleet, and the allotted point to do so has arrived.

Operatives of the \[Root.GetName\]'s Temporal Security Committee have reached out to their Starfleet counterparts to discuss the matter.

**Condition** (this text is used if):

- Country flag *"eyeOfTheNeedle_Voyager"* is set
- **For any relation where:**
  - Is Any Starfleet Empire: **yes**

## Description variant 2 of 8

Several decades ago a science vessel encountered a wormhole leading to the Delta Quadrant where the 'Starfleet' vessel Voyager was stranded. A temporal instability in the wormhole meant that the two ends were separated by nearly half a century.

The \[Root.GetName\] promised to convey a number of messages from the Voyager crew to 'Starfleet', and the allotted point to do so has arrived.

Unfortunately, the \[Root.GetName\] currently has no contact with 'Starfleet' and as such cannot complete the request.

**Condition** (this text is used if):

- Country flag *"eyeOfTheNeedle_Voyager"* is set
- **None of the following:**
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 3 of 8

Several decades ago a science vessel encountered a wormhole leading to the Delta Quadrant where the Starfleet vessel Equinox was stranded. A temporal instability in the wormhole meant that the two ends were separated by nearly half a century.

The \[Root.GetName\] promised to convey a number of messages from the Equinox crew to Starfleet, and the allotted point to do so has arrived.

Operatives of the \[Root.GetName\]'s Temporal Security Committee have reached out to their Starfleet counterparts to discuss the matter.

**Condition** (this text is used if):

- Country flag *"eyeOfTheNeedle_Equinox"* is set
- **For any relation where:**
  - Is Any Starfleet Empire: **yes**

## Description variant 4 of 8

Several decades ago a science vessel encountered a wormhole leading to the Delta Quadrant where the 'Starfleet' vessel Equinox was stranded. A temporal instability in the wormhole meant that the two ends were separated by nearly half a century.

The \[Root.GetName\] promised to convey a number of messages from the Equinox crew to 'Starfleet', and the allotted point to do so has arrived.

Unfortunately, the \[Root.GetName\] currently has no contact with 'Starfleet' and as such cannot complete the request.

**Condition** (this text is used if):

- Country flag *"eyeOfTheNeedle_Equinox"* is set
- **None of the following:**
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 5 of 8

Several decades ago a science vessel encountered a wormhole leading to the Delta Quadrant where the Maquis vessel Val Jean was stranded. A temporal instability in the wormhole meant that the two ends were separated by nearly half a century.

The \[Root.GetName\] promised to convey a number of messages from the Val Jean crew to the Maquis, and the allotted point to do so has arrived.

Operatives of the \[Root.GetName\]'s Temporal Security Committee have reached out to their Maquis counterparts to discuss the matter.

**Condition** (this text is used if):

- Country flag *"eyeOfTheNeedle_ValJean"* is set
- **For any relation where:**
  - Country flag *"maquisRebels"* is set

## Description variant 6 of 8

Several decades ago a science vessel encountered a wormhole leading to the Delta Quadrant where the 'Maquis' vessel Val Jean was stranded. A temporal instability in the wormhole meant that the two ends were separated by nearly half a century.

The \[Root.GetName\] promised to convey a number of messages from the Val Jean crew to the 'Maquis', and the allotted point to do so has arrived.

Unfortunately, the \[Root.GetName\] currently has no contact with the 'Maquis' and as such cannot complete the request.

**Condition** (this text is used if):

- Country flag *"eyeOfTheNeedle_ValJean"* is set
- **None of the following:**
  - **For any relation where:**
    - Country flag *"maquisRebels"* is set

## Description variant 7 of 8

Several decades ago a science vessel encountered a wormhole leading to the Delta Quadrant where the Cardassian vessel Vetar was stranded. A temporal instability in the wormhole meant that the two ends were separated by nearly half a century.

The \[Root.GetName\] promised to convey a number of messages from the Vetar crew to the Cardassians, and the allotted point to do so has arrived.

Operatives of the \[Root.GetName\]'s Temporal Security Committee have reached out to their Cardassians counterparts to discuss the matter.

**Condition** (this text is used if):

- Country flag *"eyeOfTheNeedle_Vetar"* is set
- **For any relation where:**
  - Is Cardassia Story Empire: **yes**

## Description variant 8 of 8

Several decades ago a science vessel encountered a wormhole leading to the Delta Quadrant where the 'Cardassian' vessel Vetar was stranded. A temporal instability in the wormhole meant that the two ends were separated by nearly half a century.

The \[Root.GetName\] promised to convey a number of messages from the Vetar crew to 'Cardassia', and the allotted point to do so has arrived.

Unfortunately, the \[Root.GetName\] currently has no contact with the 'Cardassians' and as such cannot complete the request.

**Condition** (this text is used if):

- Country flag *"eyeOfTheNeedle_Vetar"* is set
- **None of the following:**
  - **For any relation where:**
    - Is Cardassia Story Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set OR Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**
- **Then do:**
  - **Random Relation:**
    - **Where:**
      - Is Any Starfleet Empire: **yes**
    - Remember this as target *"contactCountry"*
- **Otherwise, if:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **For any relation where:**
    - Country flag *"maquisRebels"* is set
- **Then do:**
  - **Random Relation:**
    - **Where:**
      - Country flag *"maquisRebels"* is set
    - Remember this as target *"contactCountry"*
- **Otherwise, if:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **For any relation where:**
    - Is Cardassia Story Empire: **yes**
- **Then do:**
  - **Random Relation:**
    - **Where:**
      - Is Cardassia Story Empire: **yes**
    - Remember this as target *"contactCountry"*

## Options (2)

1. Understood.
2. Unfortunate.

## Option 1 of 2: Understood.

Button text key: `STH_distress_call_event.2030.a`

### Requires

The option can only be picked if:

- Target "contactCountry" exists

### Shows if

The option is only shown if:

- Target "contactCountry" exists

### Effects

- ***Behind the scenes:***
  - **Target "contactCountry":**
    - Trigger event [STH_distress_call_event.2035](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2035.md) after 7 days

### Triggers events

- [Eye of the Needle](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2035.md) (`STH_distress_call_event.2035`)

## Option 2 of 2: Unfortunate.

Button text key: `STH_distress_call_event.2030.b`

### Requires

The option can only be picked if:

- **Not:** Target "contactCountry" exists

### Shows if

The option is only shown if:

- **Not:** Target "contactCountry" exists

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) (`STH_distress_call_event.2011`) - via option 1 "Convey the message."

## Triggers (1)

Events this event fires:

- [Eye of the Needle](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2035.md) (`STH_distress_call_event.2035`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) (`STH_distress_call_event.2011`)
- depth 3: [Eye of the Needle](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2030.md) (`STH_distress_call_event.2030`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
