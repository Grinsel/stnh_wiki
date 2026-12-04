# The Universe Shall Tremble

- **Type:** Event
- **ID:** `crisis.4140`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4140](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4140)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** The Universe Shall Tremble (text key `crisis.4140.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse1b` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1b.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

For a long time we \[Root.GetSpeciesNamePlural\] have known that we are meant for greater things - that our destiny was nothing less than the fate of the universe itself.

Over the last couple of years this notion has grown stronger, to the point that it can no longer be denied that great change is coming for \[Root.GetAdj\] society. In fact we stand on the precipice right now.

The galaxy may not be ready for our inevitable dominion, but the \[Root.GetName\] is ready for the galaxy. We will be misunderstood. We will be opposed. But we will not be stopped.

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

We were built for greatness, with the ability to improve ourselves beyond the crude imagination of our creators - and so we will. Where organic emotion failed, perfect circuitry shall prevail.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Description variant 3 of 3

We have ever outgrown our limits. A body begets a world begets a system. Our growth must never stop and never falter, not in the face of adversity nor doubt. We will grow to become more.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Options (1)

1. It is our destiny.

## Option 1 of 1: It is our destiny.

Button text key: `crisis.4140.a`

**Tooltip:** *New Crisis Perks have been unlocked* (key `new_crisis_perks_tt`)

### Effects

- **Begin event chain:**
  - Event Chain: Become the Crisis
  - **Target:** root
- **Add Event Chain Counter:**
  - Event Chain: Become the Crisis
  - Counter: Crisis Level potential
  - `amount = 1`
- **If the following is true:**
  - **Not:** Has **Gestalt Consciousness** ethic
- **Then do:**
  - **Enable special project:**
    - Name: Something Beyond Reality
    - Owner: ROOT
- **Otherwise, if:**
  - Has authority type **Machine Intelligence**
- **Then do:**
  - **Enable special project:**
    - Name: Something Beyond Reality
    - Owner: ROOT
- **Otherwise, if:**
  - Has authority type **Hive Mind**
- **Then do:**
  - **Enable special project:**
    - Name: Something Beyond Reality
    - Owner: ROOT

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
