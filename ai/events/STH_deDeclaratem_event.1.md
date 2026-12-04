# De Declaratem

- **Type:** Event
- **ID:** `STH_deDeclaratem_event.1`
- **Listed in:** [Events > STH_deDeclaratem_event](https://www.stnewhorizons.org/ai/events/groups/sth-dedeclaratem-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_deDeclaratem_event` (faction: generic, category: anomaly, 15 events)
- **Title:** De Declaratem (text key `STH_deDeclaratem_event.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_deDeclaratem1` ([image](https://www.stnewhorizons.org/pictures/deDeclaratem1.webp))
- **Source file:** `STH_anomaly_deDeclaratem.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The \[Root.GetFleetName\] has successfully generated a static warp bubble around the ship trapped within \[deDeclaratemBlackHole.GetName\]'s event horizon.

The \[Root.GetFleetName\] rocks as the main deflector struggles to maintain the field, but after several minutes the vessel has been pulled free.

The bridge falls silent as the viewscreen resolves the ship and confirms its identity: the UESP Manhire, XCV-247. A Declaration class vessel reported lost en route to Vulcan in 2098.

The Declaration class were Earth's first truly interstellar vessels, borrowing heavily from Vulcan design principles. That one somehow managed to become trapped within a black hole and survive is an amazing feat.

**Condition** (this text is used if):

- **The owner:**
  - Is an Earth story empire OR Species class is **Humanoid**

## Description variant 2 of 3

The \[Root.GetFleetName\] has successfully generated a static warp bubble around the ship trapped within \[deDeclaratemBlackHole.GetName\]'s event horizon.

The \[Root.GetFleetName\] rocks as the main deflector struggles to maintain the field, but after several minutes the vessel has been pulled free.

The viewscreen resolves the ship and confirms its identity: the UESP Manhire, XCV-247. An Earth vessel of the Declaration class vessel reported lost en route to Vulcan in 2098.

The Declaration class were Earth's first truly interstellar vessels, borrowing heavily from Vulcan design principles. That one somehow managed to become trapped within a black hole and survive is an amazing feat.

**Condition** (this text is used if):

- **None of the following:**
  - **The owner:**
    - Is an Earth story empire OR Species class is **Humanoid**
- **For any country where:**
  - Is an Earth story empire OR Species class is **Humanoid**
  - **Not:** Is the same as The root scope -> The owner
  - Has communications with The root scope -> The owner

## Description variant 3 of 3

The \[Root.GetFleetName\] has successfully generated a static warp bubble around the ship trapped within \[deDeclaratemBlackHole.GetName\]'s event horizon.

The \[Root.GetFleetName\] rocks as the main deflector struggles to maintain the field, but after several minutes the vessel has been pulled free.

The bridge falls silent as the viewscreen resolves the ship. While the vessel is of an unknown design, it is clearly primitive. That one somehow managed to become trapped within a black hole and survive is an amazing feat.

Further scans of the hull show a series of markings in an alien writing: 'UESP Manhire'.

**Condition** (this text is used if):

- **None of the following:**
  - **The owner:**
    - Is an Earth story empire OR Species class is **Humanoid**
- **Any one of:**
  - **For any country where:**
    - Is an Earth story empire OR Species class is **Humanoid**
    - **Not:** Is the same as The root scope -> The owner
    - **Not:** Has communications with The root scope -> The owner
  - **None of the following:**
    - **For any country where:**
      - Is an Earth story empire OR Species class is **Humanoid**

## Trigger Conditions

The event can only fire if:

- **The star system:**
  - **Any System Planet:**
    - Planet class is **Black Hole**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **Random System Planet:**
    - **Where:**
      - Planet class is **Black Hole**
    - Set Carrier Flag: DeDeclaratemBlackHole
    - Remember this globally as target *"deDeclaratemBlackHole"*
    - **Create Ambient Object:**
      - Type: UESP Manhire
      - Location: Root
      - **Entity Offset:**
        - `min = 10`
        - `max = 20`
      - **Entity Offset Height:**
        - `min = 10`
        - `max = 15`
    - **Last Created Ambient Object:**
      - Set Ambient Object Flag: Xcv247
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire OR Species class is **Humanoid**
    - **Not:** Is the same as The root scope -> The owner
  - Remember this as target *"humanCountry"*

## Options (4)

1. Board the vessel.
2. Scan the vessel in more detail.
3. Alert the \[humanCountry.GetName\].
4. Target practice!

## Option 1 of 4: Board the vessel.

Button text key: `STH_deDeclaratem_event.1.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_deDeclaratem_event.2](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) after 2 days
    - **30:**
      - Trigger event [STH_deDeclaratem_event.3](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) after 2 days

### Triggers events

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) (`STH_deDeclaratem_event.2`)
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`)

## Option 2 of 4: Scan the vessel in more detail.

Button text key: `STH_deDeclaratem_event.1.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_deDeclaratem_event.4](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) after 5 days
    - **50:**
      - Trigger event [STH_deDeclaratem_event.5](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) after 5 days
    - **20:**
      - Trigger event [STH_deDeclaratem_event.6](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) after 5 days

### Triggers events

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) (`STH_deDeclaratem_event.4`)
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`)
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) (`STH_deDeclaratem_event.6`)

## Option 3 of 4: Alert the \[humanCountry.GetName\].

Button text key: `STH_deDeclaratem_event.1.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Is an Earth story empire
    - Species class is **Humanoid**
  - **For any country where:**
    - Is an Earth story empire OR Species class is **Humanoid**
    - **Not:** Is the same as The root scope -> The owner
    - Has communications with The root scope -> The owner

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_deDeclaratem_event.7](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) after 2 days

### Triggers events

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) (`STH_deDeclaratem_event.7`)

## Option 4 of 4: Target practice!

Button text key: `STH_deDeclaratem_event.1.d`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Is an Earth story empire
    - Species class is **Humanoid**
  - **None of these:**
    - Pacifist Country Traditions: **yes**
    - Egalitarian Country Traditions: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_deDeclaratem_event.8](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) after 2 days

### Triggers events

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) (`STH_deDeclaratem_event.8`)

## Triggers (7)

Events this event fires:

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) (`STH_deDeclaratem_event.2`) - from option 1
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`) - from option 1
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) (`STH_deDeclaratem_event.4`) - from option 2
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`) - from option 2
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) (`STH_deDeclaratem_event.6`) - from option 2
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) (`STH_deDeclaratem_event.7`) - from option 3
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) (`STH_deDeclaratem_event.8`) - from option 4

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`) <- **this event**
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) (`STH_deDeclaratem_event.2`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) (`STH_deDeclaratem_event.4`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) (`STH_deDeclaratem_event.6`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) (`STH_deDeclaratem_event.7`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) (`STH_deDeclaratem_event.8`)
- depth 2: [Research Opportunities](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.9.md) (`STH_deDeclaratem_event.9`)
- depth 2: [Captain \[UESPManhireCaptain.GetName\]'s Thanks](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.10.md) (`STH_deDeclaratem_event.10`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) (`STH_deDeclaratem_event.12`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.11.md) (`STH_deDeclaratem_event.11`)

## Flags set by this event

`xcv247`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
