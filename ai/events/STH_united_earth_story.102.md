# \[From.GetName\]

- **Type:** Event
- **ID:** `STH_united_earth_story.102`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.102](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** \[From.GetName\] (text key `STH_united_earth_story.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseSeleya2` ([image](https://www.stnewhorizons.org/pictures/expanseSeleya2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

It isn't often that the Vulcans offer Humanity such overt assistance. Not even the early warnings of the Xindi's plan stirred them into action. The Enterprise's rescue of the \[From.GetName\] from the Expanse changed that.

The \[Root.GetName\] can only hope that as the \[From.GetName\] returns to \[From.Owner.Capital.GetName\], its crew advocate more equal treatment and cooperation.

**Condition** (this text is used if):

- **Not:** Country flag *"xindi_crisis_complete_loss"* is set

## Description variant 2 of 3

With the loss of the homeworld, even the assistance of the \[From.GetName\] does little to blunt public anger against the \[From.Owner.GetName\]. Despite years of supposed support and acquiescence to \[From.Owner.GetSpeciesName\] demands, when the \[Root.GetSpeciesName\] race was mortally threatened just a single ship was provided.

While the \[From.GetName\] and its crew have earned the gratitude of the \[Root.GetName\], the same can not be said of \[From.Owner.Capital.GetName\] itself.

**Condition** (this text is used if):

- Country flag *"xindi_crisis_complete_loss"* is set

## Description variant 3 of 3

It isn't often that the Vulcans offer Humanity such overt assistance. Not even the early warnings of the Xindi's plan stirred them into action. The Enterprise's rescue of the \[From.GetName\] from the Expanse changed that.

The \[Root.GetName\] can only hope that as the \[From.GetName\] returns to \[From.Owner.Capital.GetName\], its crew advocate more equal treatment and cooperation.

An unexpected positive from this whole ordeal is that the crews of the Seleya and Kumari worked really well together defending Earth, it could be a start in repairing the rifts between both species. A word from our liaisons on both homeworlds could go a long way to improving relations between Andor and Vulcan.

**Condition** (this text is used if):

- **Not:** Country flag *"xindi_crisis_complete_loss"* is set
- Country flag *"expanseShranHelped"* is set
- Country flag *"expanseHelpedVulcansWin"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Remember this globally as target *"xindiEarth2"*
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Remember this globally as target *"xindiVulcan2"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this globally as target *"xindiAndoria2"*

## Options (3)

1. Understood.
2. Understood.
3. Time to start mending old wounds.

## Option 1 of 3: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Country flag *"xindi_crisis_complete_loss"* is set

## Option 2 of 3: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- **Not:** Country flag *"xindi_crisis_complete_loss"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Apply opinion modifier *"triggered_repelled_xindi"* towards Target "xindiVulcan2"
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Apply opinion modifier *"triggered_repelled_xindi"* towards Target "xindiEarth2"

## Option 3 of 3: Time to start mending old wounds.

Button text key: `STH_united_earth_story.102.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"xindi_chain_andor_helped"* is set
- **The owner:**
  - Country flag *"xindi_chain_vulcan_helped"* is set
- **The owner:**
  - **Not:** Country flag *"xindi_crisis_complete_loss"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Apply opinion modifier *"triggered_repelled_xindi"* towards Target "xindiVulcan2"
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Apply opinion modifier *"triggered_repelled_xindi"* towards Target "xindiEarth2"
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Apply opinion modifier *"triggered_repelled_xindi"* towards Target "xindiAndoria2"
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Apply opinion modifier *"triggered_repelled_xindi"* towards Target "xindiVulcan2"

## Triggered By (1)

Events that fire this event:

- [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.100.md) (`STH_united_earth_story.100`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.101.md) (`STH_united_earth_story.101`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.102.md) (`STH_united_earth_story.102`) <- **this event**
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.103.md) (`STH_united_earth_story.103`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.104.md) (`STH_united_earth_story.104`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.105.md) (`STH_united_earth_story.105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
