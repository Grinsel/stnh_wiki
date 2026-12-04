# Space Amoebas

- **Type:** Event
- **ID:** `story.101`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.101](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Space Amoebas (text key `story.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfromfrom`
- **Picture:** `GFX_evt_fleet_evil` ([image](https://www.stnewhorizons.org/pictures/fleet_evil.webp))
- **Source file:** `story_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Depending on:**
  - Trigger: Has Ethic
  - **Fanatic Xenophile:**
    - The entities encountered by our fleets some time ago are new, wondrous, forms of spaceborne life. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. We should leave it be and remotely monitor the creature and its kin from \[Root.Owner.Capital.GetName\].
  - **Fanatic Xenophobe:**
    - The entities encountered by our fleets some time ago are new, horrifying lifeforms. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. There would be little harm in putting the monstrosities out of their misery. For science, or some equivalent.
  - **Fanatic Militarist:**
    - The entities encountered by our fleets some time ago are spaceborne forms of life. Quickly nicknamed "Space Amoeba" following a tactician's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. The creature displays aggressive behavior towards \[Root.Owner.GetAdj\] ships but further study might be warranted.
  - **Fanatic Pacifist:**
    - The entities encountered by our fleets some time ago are new, spaceborne lifeforms. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. Despite its apparent orneriness, further study is warranted - we can remotely monitor the creature and its kin from \[Root.Owner.Capital.GetName\].
  - **Fanatic Materialist:**
    - The entities encountered by our fleets some time ago are spaceborne forms of life. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette.
  - **Xenophile:**
    - The entities encountered by our fleets some time ago are new, wondrous, forms of spaceborne life. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. We should leave it be and remotely monitor the creature and its kin from \[Root.Owner.Capital.GetName\].
  - **Xenophobe:**
    - The entities encountered by our fleets some time ago are new, horrifying lifeforms. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. There would be little harm in putting the monstrosities out of their misery. For science, or some equivalent.
  - **Militarist:**
    - The entities encountered by our fleets some time ago are spaceborne forms of life. Quickly nicknamed "Space Amoeba" following a tactician's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. The creature displays aggressive behavior towards \[Root.Owner.GetAdj\] ships but further study might be warranted.
  - **Pacifist:**
    - The entities encountered by our fleets some time ago are new, spaceborne lifeforms. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. Despite its apparent orneriness, further study is warranted - we can remotely monitor the creature and its kin from \[Root.Owner.Capital.GetName\].
  - **Materialist:**
    - The entities encountered by our fleets some time ago are spaceborne forms of life. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette.
  - **Gestalt Consciousness:**
    - The entities encountered by our fleets some time ago are new, spaceborne lifeforms. While significantly larger than a \[Root.Owner.GetAdj\] Corvette, these "Space Amoeba" herds are minuscule next to our full corpus.
  - **Fail text:**
    - The entities encountered by our fleets some time ago are new, spaceborne lifeforms. Quickly nicknamed "Space Amoeba" following an analyst's gross misreading of initial sensor output, the creature is in fact larger than the average \[Root.Owner.GetAdj\] corvette. Despite its apparent orneriness, further study is warranted - we can remotely monitor the creature and its kin from \[Root.Owner.Capital.GetName\].

## Options (4)

1. Easy prey.
2. Fascinating creatures.
3. A study may expedite future extermination.
4. We can learn to co-exist.

## Option 1 of 4: Easy prey.

Button text key: `story.101.aa`

**Tooltip:** *+1000 for every Space Amoeba fleet destroyed* (key `story.101.aa.amoebahunt`)

### Shows if

The option is only shown if:

- Is Xenophobe OR Is Militarist OR Is homicidal

### Effects

- Apply modifier **"Amoeba Hunter"** for -1 days

## Option 2 of 4: Fascinating creatures.

Button text key: `story.101.bb`

### Shows if

The option is only shown if:

- **Not:** Has civic **Determined Exterminator**

### Effects

- **The capital planet:**
  - **Enable special project:**
    - Name: Space Amoeba Study
    - Location: This
    - Owner: Root

## Option 3 of 4: A study may expedite future extermination.

Button text key: `story.101.bb.exter`

### Shows if

The option is only shown if:

- Has civic **Determined Exterminator**

### Effects

- **The capital planet:**
  - **Enable special project:**
    - Name: Space Amoeba Study
    - Location: This
    - Owner: Root

## Option 4 of 4: We can learn to co-exist.

Button text key: `story.101.cc`

### Shows if

The option is only shown if:

- Is Xenophile OR Is Pacifist

### Effects

- **The capital planet:**
  - **Enable special project:**
    - Name: Amoeboid Pacification
    - Location: This
    - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`story.100`](https://www.stnewhorizons.org/ai/events/story.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`story.100`](https://www.stnewhorizons.org/ai/events/story.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`story.100`](https://www.stnewhorizons.org/ai/events/story.100.md)
- depth 1: [Space Amoebas](https://www.stnewhorizons.org/ai/events/story.101.md) (`story.101`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
