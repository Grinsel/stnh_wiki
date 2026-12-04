# Disputes Among Allies

- **Type:** Event
- **ID:** `envoy_events.18`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.18](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Disputes Among Allies (text key `envoy_events.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_voting` ([image](https://www.stnewhorizons.org/pictures/voting.webp))
- **Source file:** `envoy_events.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_loser.GetName\] once again rising to the fore. Our representative, \[dispute_winner_envoy.GetName\], was able to persuade many of the benefits of a more militaristic outlook, highlighting the cowardice and naivety inherent in the beliefs of the \[dispute_loser.GetAdj\] envoy, \[dispute_loser_envoy.GetName\]. However, the \[dispute_loser.GetSpeciesNamePlural\] took this turn of events poorly, complaining at the encroachment on their values and expressing concern at the direction the federation is currently taking.

**Condition** (this text is used if):

- Is Militarist
- **Target "dispute loser":**
  - Is Pacifist

## Description variant 2 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_loser.GetName\] once again rising to the fore. Our representative, \[dispute_winner_envoy.GetName\], was able to persuade many of the benefits of a more pacifistic outlook, demonstrating the dangers caused to us all by \[dispute_loser.GetAdj\] warmongering. Fortunately, the \[dispute_loser.GetSpeciesNamePlural\] took this in good grace, recognizing the need for compromise in the interest of a more harmonious relationship with their alliance partners.

**Condition** (this text is used if):

- Is Pacifist
- **Target "dispute loser":**
  - Is Militarist

## Description variant 3 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_loser.GetName\] once again rising to the fore. Our representative, \[dispute_winner_envoy.GetName\], was able to persuade many of the benefits of spiritualism, revealing for all to see the problems excessive materialism causes \[dispute_loser.GetAdj\] society. Fortunately, the \[dispute_loser.GetSpeciesNamePlural\] took this in good grace, recognizing the need for compromise in the interest of a more harmonious relationship with their alliance partners.

**Condition** (this text is used if):

- Is Spiritualist
- **Target "dispute loser":**
  - Is Materialist

## Description variant 4 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_loser.GetName\] once again rising to the fore. Our representative, \[dispute_winner_envoy.GetName\], was able to persuade many of the benefits of a materialist outlook, demonstrating the backwardness of \[dispute_loser.GetAdj\] spiritualist superstitions. Fortunately, the \[dispute_loser.GetSpeciesNamePlural\] took this in good grace, recognizing the need for compromise in the interest of a more harmonious relationship with their alliance partners.

**Condition** (this text is used if):

- Is Materialist
- **Target "dispute loser":**
  - Is Spiritualist

## Description variant 5 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_loser.GetName\] once again rising to the fore. Our representative, \[dispute_winner_envoy.GetName\], was able to convince many of the benefits of a xenophilic outlook, where all species in the federation seek to get along, rather than constantly being suspicious of our peers, as the \[dispute_loser.GetAdj\] envoy \[dispute_loser_envoy.GetName\] would have us be. Fortunately, the \[dispute_loser.GetSpeciesNamePlural\] took this in good grace, recognizing the need for compromise in the interest of a more harmonious relationship with their alliance partners.

**Condition** (this text is used if):

- Is Xenophile
- **Target "dispute loser":**
  - Is Xenophobe

## Description variant 6 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_loser.GetName\] once again rising to the fore. Our representative, \[dispute_winner_envoy.GetName\], was able to convince many of the benefits of a xenophobic outlook, where federation members look out for themselves first, rather than following the utopian idealism of the \[dispute_loser.GetSpeciesNamePlural\]. Fortunately, the \[dispute_loser.GetSpeciesNamePlural\] took this in good grace, recognizing the need for compromise in the interest of a more harmonious relationship with their alliance partners.

**Condition** (this text is used if):

- Is Xenophobe
- **Target "dispute loser":**
  - Is Xenophile

## Description variant 7 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_loser.GetName\] once again rising to the fore. Our representative, \[dispute_winner_envoy.GetName\], was able to convince many of the benefits of a more egalitarian outlook, where all are considered free and evil, safe from the predations of authoritarianism that many \[dispute_loser.GetSpeciesNamePlural\] suffer under. Fortunately, the \[dispute_loser.GetSpeciesNamePlural\] took this in good grace, recognizing the need for compromise in the interest of a more harmonious relationship with their alliance partners.

**Condition** (this text is used if):

- Is Egalitarian
- **Target "dispute loser":**
  - Is Authoritarian

## Description variant 8 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_loser.GetName\] once again rising to the fore. Our representative, \[dispute_winner_envoy.GetName\], was able to convince many of the benefits of a more authoritarian outlook, with a focus on law and order that would allow us to escape the dangers of \[dispute_loser.GetAdj\] idealism about equality. Fortunately, the \[dispute_loser.GetSpeciesNamePlural\] took this in good grace, recognizing the need for compromise in the interest of a more harmonious relationship with their alliance partners.

**Condition** (this text is used if):

- Is Authoritarian
- **Target "dispute loser":**
  - Is Egalitarian

## Options (1)

1. They simply could not bear the superiority of our ways.

## Option 1 of 1: They simply could not bear the superiority of our ways.

Button text key: `envoy_events.18.A`

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_ideological_dispute"* towards The root scope
- **The federation:**
  - -30 Add Cohesion

## Triggered By (1)

Events that fire this event:

- [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.17.md) (`envoy_events.17`) - via option 1 "We cannot compromise on our values."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`envoy_events.16`](https://www.stnewhorizons.org/ai/events/envoy_events.16.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`envoy_events.16`](https://www.stnewhorizons.org/ai/events/envoy_events.16.md)
- depth 1: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.17.md) (`envoy_events.17`)
- depth 2: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.18.md) (`envoy_events.18`) <- **this event**
- depth 2: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.19.md) (`envoy_events.19`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
