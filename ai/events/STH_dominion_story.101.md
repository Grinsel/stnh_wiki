# Anomalous Substance

- **Type:** Event
- **ID:** `STH_dominion_story.101`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.101](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.101)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Anomalous Substance (text key `STH_dominion_story.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_the_hundred_1` ([image](https://www.stnewhorizons.org/pictures/theHundred1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

While surveying \[From.GetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s science officer has detected an anomalous morphogenic fluid pooled at the bottom of a natural crevice on the planet's northern hemisphere.

It appears to exhibit some capacity for independent movement, however full analysis will require the facilities aboard the \[Root.GetFleetName\].

A substantial effort will be required to safely penetrate a naturally shielded layer of rock preventing easier extraction.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**
  - **None of the following:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
  - **Not:** Country flag *"found_changeling"* is set

## Description variant 2 of 4

While surveying \[From.GetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s science officer has detected a morphogenic fluid pooled at the bottom of a natural crevice on the planet's eastern hemisphere, displaying properties similar to juvenile changelings encountered elsewhere in the galaxy.

It appears to exhibit some capacity for independent movement, however full analysis will require the facilities aboard the \[Root.GetFleetName\].

A substantial effort will be required to safely penetrate a naturally shielded layer of rock preventing easier extraction.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**
  - **None of the following:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
  - Country flag *"found_changeling"* is set

## Description variant 3 of 4

While surveying \[From.GetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s science officer has detected a morphogenic fluid pooled at the bottom of a natural crevice on the planet's western hemisphere, displaying properties similar to the Founders of the Dominion.

It appears to exhibit some capacity for independent movement, however full analysis will require the facilities aboard the \[Root.GetFleetName\].

A substantial effort will be required to safely penetrate a naturally shielded layer of rock preventing easier extraction.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**
  - **For any country where:**
    - Is Changeling Empire: **yes**
    - Has communications with The root scope -> The owner

## Description variant 4 of 4

While surveying \[From.GetName\], the \[Root.GetFleetName\] has detected a morphogenic fluid pooled at the bottom of a natural crevice on the planet's southern hemisphere, displaying properties similar to honoured Founders.

It appears to exhibit some capacity for independent movement, however full analysis to determine it's godhood will require the facilities aboard the \[Root.GetFleetName\].

A substantial effort will be required to safely penetrate a naturally shielded layer of rock preventing easier extraction.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **yes**

## Options (2)

1. Bring it aboard.
2. Leave it alone.

## Option 1 of 2: Bring it aboard.

Button text key: `STH_dominion_story.101.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Energy Credits: Amount: at least 100

### Effects

- **Enable special project:**
  - Name: Strange Fluid
  - Owner: Root.Owner
  - Location: From

## Option 2 of 2: Leave it alone.

Button text key: `STH_dominion_story.101.b`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
