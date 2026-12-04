# The Blue World

- **Type:** Event
- **ID:** `sth_voth_distant_origin.100`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.100](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Blue World (text key `sth_voth_distant_origin.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

The final triangulations are complete, and the conclusion is more disturbing than any doctrine-minister anticipated. Every surviving model still converges on a lost blue world, yet no living planetary record remains for us to verify. Either the cradle has been obliterated, or it has slipped beyond the reach of every archive we possess.

Even so, the chain of memory is broken no longer. We know now that our beginning was real.

**Condition** (this text is used if):

- Country flag *"sth_voth_distant_origin_earth_missing"* is set

## Description variant 2 of 5

The final triangulations have resolved onto a living blue world: \[From.GetName\]. Its atmosphere, biosphere, and fossil cadence align with the suppressed cradle models. Yet no sovereign authority claims it. A world of origin still endures, but it does so without a recognized guardian.

**Condition** (this text is used if):

- Country flag *"sth_voth_distant_origin_earth_unowned"* is set
- The source exists

## Description variant 3 of 5

The final triangulations have resolved onto a living blue world: \[From.GetName\]. Its atmospheric and fossil signatures align too closely with the forbidden cradle models to dismiss. More unsettling still, the world is presently administered by \[FromFrom.GetName\], a power with no evident place in our oldest remembered strata.

**Condition** (this text is used if):

- Country flag *"sth_voth_distant_origin_earth_owner_nonhuman"* is set
- The source exists
- The source's source exists

## Description variant 4 of 5

The final triangulations have resolved onto a living blue world: \[From.GetName\]. The atmospheric profile, fossil cadence, and ancient divergence models all align. Our long-buried cradle was real, and it now lies within the jurisdiction of \[FromFrom.GetName\].

**Condition** (this text is used if):

- The source exists
- The source's source exists

## Description variant 5 of 5

The final triangulations have resolved onto a living blue world: \[From.GetName\]. Its atmospheric and fossil signatures align with the most suppressed cradle hypotheses. We have found the world, even if much of its present history remains uncertain.

**Condition** (this text is used if):

- The source exists

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Voth Distant Origin Earth Is Revealed: **yes**

## Options (3)

1. Preserve every shard of evidence.
2. Confine this knowledge to the Ministry.
3. Begin long-range reclamation assessments.

## Option 1 of 3: Preserve every shard of evidence.

Button text key: `sth_voth_distant_origin.100.a`

### Effects

- Set variable *"sth_voth_origin_truth_progress"* = 1
- Set variable *"sth_voth_remembrance_pressure"* = 2
- Gain Society Research +300, Unity +50

## Option 2 of 3: Confine this knowledge to the Ministry.

Button text key: `sth_voth_distant_origin.100.b`

### Effects

- Set variable *"sth_voth_doctrine_pressure"* = 1
- Gain Unity +150
- Apply modifier **"Clerical edict"** for 2400 days

## Option 3 of 3: Begin long-range reclamation assessments.

Button text key: `sth_voth_distant_origin.100.c`

### Effects

- Set variable *"sth_voth_reclamation_pressure"* = 2
- Gain Influence +100, Alloys +500

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
