# The Judgment of Lembatta

- **Type:** Event
- **ID:** `STH_lembatta.200`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.200](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Judgment of Lembatta (text key `STH_lembatta.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The last commanders of the Acheron mission left us no easy answer. Their final records are full of sacrifice, division, and desperate pragmatism. The Ashen Veil can be left intact and its quarantine renewed. Its archives can be opened and mined for the knowledge they contain. Or the network can be turned toward harder purposes, as the weapon-minded among the lost expedition once argued.

The fate of the Lembatta Cluster now rests with us.

## Options (4)

1. Renew the quarantine and preserve their sacrifice.
2. Open the archives and extract what can be learned.
3. Reforge the Veil into a strategic instrument.
4. Assimilate the Veil and all knowledge within it.

## Option 1 of 4: Renew the quarantine and preserve their sacrifice.

Button text key: `STH_lembatta.200.a`

### Shows if

The option is only shown if:

- Is not an Assimilator

### Effects

- Set country flag *"lembatta_resolution_quarantine"*
- Apply modifier **"Renao Protectorate"** for -1 days
- **Large Scaling Research Reward:**
  - Research Type: Physics Research
- **Large Scaling Research Reward:**
  - Research Type: Society Research
- Medium Scaling Unity Reward: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.205](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md) after 1 days
  - Trigger event [STH_lembatta.210](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) after 2 days
  - Trigger event [STH_lembatta.300](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) after 720 days

### Triggers events

- [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- [The Renao Emerge](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) (`STH_lembatta.210`)
- [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`)

### Flags set

`lembatta_resolution_quarantine`

## Option 2 of 4: Open the archives and extract what can be learned.

Button text key: `STH_lembatta.200.b`

### Shows if

The option is only shown if:

- Is not an Assimilator

### Effects

- Set country flag *"lembatta_resolution_archive"*
- Apply modifier **"Ashen Veil Archives"** for -1 days
- **Large Scaling Research Reward:**
  - Research Type: Engineering Research
- **Large Scaling Research Reward:**
  - Research Type: Physics Research
- Large Artifacts Reward: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.205](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md) after 1 days
  - Trigger event [STH_lembatta.220](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) after 2 days
  - Trigger event [STH_lembatta.300](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) after 720 days

### Triggers events

- [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- [A Cautious Opening](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) (`STH_lembatta.220`)
- [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`)

### Flags set

`lembatta_resolution_archive`

## Option 3 of 4: Reforge the Veil into a strategic instrument.

Button text key: `STH_lembatta.200.c`

### Shows if

The option is only shown if:

- Is not an Assimilator

### Effects

- Set country flag *"lembatta_resolution_weaponize"*
- Apply modifier **"Weaponized Ashen Veil"** for -1 days
- Large Scaling Alloy Reward: **yes**
- **Large Scaling Research Reward:**
  - Research Type: Engineering Research
- Medium Scaling Unity Reward: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.205](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md) after 1 days
  - Trigger event [STH_lembatta.230](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) after 2 days

### Triggers events

- [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- [War in the Red Lanes](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) (`STH_lembatta.230`)

### Flags set

`lembatta_resolution_weaponize`

## Option 4 of 4: Assimilate the Veil and all knowledge within it.

Button text key: `STH_lembatta.200.d`

### Shows if

The option is only shown if:

- Is an Assimilator empire

### Effects

- Set country flag *"lembatta_resolution_assimilate"*
- Apply modifier **"Assimilated Ashen Veil"** for -1 days
- Large Scaling Alloy Reward: **yes**
- **Large Scaling Research Reward:**
  - Research Type: Engineering Research
- **Large Scaling Research Reward:**
  - Research Type: Society Research
- ***Behind the scenes:***
  - Trigger event [STH_lembatta.205](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md) after 1 days
  - Trigger event [STH_lembatta.240](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) after 2 days

### Triggers events

- [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- [Resistance on Onferin](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) (`STH_lembatta.240`)

### Flags set

`lembatta_resolution_assimilate`

## Triggered By (1)

Events that fire this event:

- [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`) - via its own effects (not a specific option)

## Triggers (6)

Events this event fires:

- [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md) - from option 1, option 2, option 3, option 4
- [The Renao Emerge](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) (`STH_lembatta.210`) - from option 1
- [A Cautious Opening](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) (`STH_lembatta.220`) - from option 2
- [War in the Red Lanes](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) (`STH_lembatta.230`) - from option 3
- [Resistance on Onferin](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) (`STH_lembatta.240`) - from option 4
- [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`) - from option 1, option 2

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`)
- depth 1: [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`) <- **this event**
- depth 2: [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- depth 2: [The Renao Emerge](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) (`STH_lembatta.210`)
- depth 2: [A Cautious Opening](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) (`STH_lembatta.220`)
- depth 2: [War in the Red Lanes](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) (`STH_lembatta.230`)
- depth 2: [Resistance on Onferin](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) (`STH_lembatta.240`)
- depth 2: [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`)
- depth 3: [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`)
- depth 4: [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)
- depth 5: [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

## Flags set by this event

`lembatta_resolution_archive`, `lembatta_resolution_assimilate`, `lembatta_resolution_quarantine`, `lembatta_resolution_weaponize`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
