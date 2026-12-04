# Mining Drone Work Ethic

- **Type:** Event
- **ID:** `story.305`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.305](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.305)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Mining Drone Work Ethic (text key `story.305.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The ancient mining drones are indeed primitive, but highly specialised. Mining Network Controller subroutines on \[Root.Capital.GetName\] indicate efficiencies could be improved by adopting several of their extraction techniques buried in the drone's memory cores; however, this could risk damaging the location data of a number of high-value mining targets nearby.

Additionally, analysis has indicated that the drones are not completely passive. They emit signal pings, though extremely infrequently and at a wavelength hard to isolate from background noise. There is no indication of what these signals may be targeting.

**Condition** (this text is used if):

- Is an Assimilator empire

## Description variant 2 of 4

When not posturing with their mining lasers aimed at \[Root.GetSpeciesAdj\] ships, the drones appear steadfast and dumbly hard-working, hacking away at mineral-poor asteroids for want of something better to do.

What is more interesting is that the drones are not completely silent, contrary to earlier assumptions. They emit signal pings, though extremely infrequently and at a wavelength hard to isolate from background noise. If there is anyone left to receive these pings may be a mystery for another time.

**Condition** (this text is used if):

- Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
- Has Normal Events: **yes**

## Description variant 3 of 4

The drones are remarkably efficient at squeezing ever-diminishing returns from rocks \[Root.GetSpeciesAdj\] miners would have soon discarded, deemed exhausted of all worthwhile mineral content. Our top engineers are working on adapting the drones' methodology for use in the \[Root.GetName\]'s Mining Networks and Stations which should improve efficiency, effectively lessening energy expenditure.

Of lesser import is the fact that the drones are not completely silent, contrary to previous assumptions. They emit signal pings, though extremely infrequently and at a wavelength hard to isolate from background noise. If there is anyone left to receive these pings may be a mystery for another time.

**Condition** (this text is used if):

- Has **Materialist** ethic OR Has **Fanatic Materialist** ethic
- Has Normal Events: **yes**

## Description variant 4 of 4

The drones and their tireless, endless work of extracting ever-diminishing resources from their local planetoids make for a somewhat dull, but nevertheless informative subject of study. In fact, Mining Networks on \[Root.Capital.GetName\] could stand to learn a thing or two about maximizing mineral extraction rates while conserving energy.

Additionally, we have found that the drones are not completely silent. They emit signal pings, though extremely infrequently and at a wavelength hard to isolate from background noise. If there is anyone left to receive these pings may be a mystery for another time.

**Condition** (this text is used if):

- **None of the following:**
  - Has **Materialist** ethic
  - Has **Fanatic Materialist** ethic
  - Has **Pacifist** ethic
  - Has **Fanatic Pacifist** ethic
- Has Normal Events: **yes**

## Options (2)

1. Easy prey.
2. Fascinating automata.

## Option 1 of 2: Easy prey.

Button text key: `story.305.aa`

### Effects

- Apply modifier **"Drone Destroyer"** for -1 days

## Option 2 of 2: Fascinating automata.

Button text key: `story.305.bb`

### Effects

- Apply modifier **"Drone Mining Techniques"** for -1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
