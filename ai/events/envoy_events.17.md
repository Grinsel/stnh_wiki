# Disputes Among Allies

- **Type:** Event
- **ID:** `envoy_events.17`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.17](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Disputes Among Allies (text key `envoy_events.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_voting` ([image](https://www.stnewhorizons.org/pictures/voting.webp))
- **Source file:** `envoy_events.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_winner.GetName\] once again rising to the fore. Our representative, \[dispute_loser_envoy.GetName\], bravely represented our side of the debate against the \[dispute_winner.GetAdj\] official, \[dispute_winner_envoy.GetName\]. However, \[dispute_loser_envoy.GetSheHe\] \[dispute_loser_envoy.GetWasWere\] unable to convince those present of the benefits of a more militaristic outlook, and as the debate turned against \[dispute_loser_envoy.GetHerHim\], \[dispute_loser_envoy.GetSheHe\] appeared increasingly rattled as accusations of "\[Root.GetAdj\] warmongering" were made against \[dispute_loser_envoy.GetHerHim\] from all sides.

Citizens across the \[Root.GetGovernmentName\] watched the debate with interest, and are increasingly concerned about how to reconcile their ideals with membership in the \[Root.Federation.GetName\].

**Condition** (this text is used if):

- Is Militarist
- **Target "dispute winner":**
  - Is Pacifist

## Description variant 2 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_winner.GetName\] once again rising to the fore. Our representative, \[dispute_loser_envoy.GetName\], bravely represented our side of the debate against the \[dispute_winner.GetAdj\] official, \[dispute_winner_envoy.GetName\]. However, \[dispute_loser_envoy.GetSheHe\] \[dispute_loser_envoy.GetWasWere\] unable to convince those present of the benefits of a more pacifistic outlook, and faced vociferous retorts from all quarters that "\[Root.GetAdj\] naivety" allegedly threatens the safety of the entire federation.

Citizens across the \[Root.GetGovernmentName\] watched the debate with interest, and are increasingly concerned about how to reconcile their ideals with membership in the \[Root.Federation.GetName\].

**Condition** (this text is used if):

- Is Pacifist
- **Target "dispute winner":**
  - Is Militarist

## Description variant 3 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_winner.GetName\] once again rising to the fore. Our representative, \[dispute_loser_envoy.GetName\], bravely represented our side of the debate against the \[dispute_winner.GetAdj\] official, \[dispute_winner_envoy.GetName\]. However, \[dispute_loser_envoy.GetSheHe\] \[dispute_loser_envoy.GetWasWere\] unable to convince those present of the benefits of a more spiritualist outlook, and witnesses were left shaking their head at the "backwardness" of \[Root.GetAdj\] "superstitions".

Citizens across the \[Root.GetGovernmentName\] watched the debate with interest, and are increasingly concerned about how to reconcile their ideals with membership in the \[Root.Federation.GetName\].

**Condition** (this text is used if):

- Is Spiritualist
- **Target "dispute winner":**
  - Is Materialist

## Description variant 4 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_winner.GetName\] once again rising to the fore. Our representative, \[dispute_loser_envoy.GetName\], bravely represented our side of the debate against the \[dispute_winner.GetAdj\] official, \[dispute_winner_envoy.GetName\]. However, \[dispute_loser_envoy.GetSheHe\] \[dispute_loser_envoy.GetWasWere\] unable to convince those present of the benefits of a more materialistic outlook, and grew increasingly rattled as \[dispute_loser_envoy.GetHerHis\] peers continued to decry \[Root.GetAdj\] "hedonism", insisting on the superiority of their superstitious ways.

Citizens across the \[Root.GetGovernmentName\] watched the debate with interest, and are increasingly concerned about how to reconcile their ideals with membership in the \[Root.Federation.GetName\].

**Condition** (this text is used if):

- Is Materialist
- **Target "dispute winner":**
  - Is Spiritualist

## Description variant 5 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_winner.GetName\] once again rising to the fore. Our representative, \[dispute_loser_envoy.GetName\], bravely represented our side of the debate against the \[dispute_winner.GetAdj\] official, \[dispute_winner_envoy.GetName\]. However, \[dispute_loser_envoy.GetSheHe\] \[dispute_loser_envoy.GetWasWere\] unable to convince those present of the benefits of a more xenophilic outlook, with \[dispute_loser_envoy.GetHerHis\] outlook flatly condemned as "dangerously liberal".

Citizens across the \[Root.GetGovernmentName\] watched the debate with interest, and are increasingly concerned about how to reconcile their ideals with membership in the \[Root.Federation.GetName\].

**Condition** (this text is used if):

- Is Xenophile
- **Target "dispute winner":**
  - Is Xenophobe

## Description variant 6 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_winner.GetName\] once again rising to the fore. Our representative, \[dispute_loser_envoy.GetName\], bravely represented our side of the debate against the \[dispute_winner.GetAdj\] official, \[dispute_winner_envoy.GetName\]. However, \[dispute_loser_envoy.GetSheHe\] \[dispute_loser_envoy.GetWasWere\] unable to convince those present of the benefits of a more xenophobic outlook, with \[dispute_loser_envoy.GetHerHis\] protestations that we should be wary of foreign influences decried as hollow and backwards prejudice.

Citizens across the \[Root.GetGovernmentName\] watched the debate with interest, and are increasingly concerned about how to reconcile their ideals with membership in the \[Root.Federation.GetName\].

**Condition** (this text is used if):

- Is Xenophobe
- **Target "dispute winner":**
  - Is Xenophile

## Description variant 7 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_winner.GetName\] once again rising to the fore. Our representative, \[dispute_loser_envoy.GetName\], bravely represented our side of the debate against the \[dispute_winner.GetAdj\] official, \[dispute_winner_envoy.GetName\]. However, \[dispute_loser_envoy.GetSheHe\] \[dispute_loser_envoy.GetWasWere\] unable to convince those present of the benefits of a more egalitarian outlook, as those living in less free societies failed to see the benefits that greater liberties would give them, instead accusing us of being "dangerously liberal".

Citizens across the \[Root.GetGovernmentName\] watched the debate with interest, and are increasingly concerned about how to reconcile their ideals with membership in the \[Root.Federation.GetName\].

**Condition** (this text is used if):

- Is Egalitarian
- **Target "dispute winner":**
  - Is Authoritarian

## Description variant 8 of 8

The recent law changes in the \[Root.Federation.GetName\] caused a significant stir, with old ideological debates between ourselves and the \[dispute_winner.GetName\] once again rising to the fore. Our representative, \[dispute_loser_envoy.GetName\], bravely represented our side of the debate against the \[dispute_winner.GetAdj\] official, \[dispute_winner_envoy.GetName\]. However, \[dispute_loser_envoy.GetSheHe\] \[dispute_loser_envoy.GetWasWere\] unable to convince those present of the benefits of a more authoritarian outlook, with witnesses increasingly convinced at the alleged evil of impinging on the liberties of the individual.

Citizens across the \[Root.GetGovernmentName\] watched the debate with interest, and are increasingly concerned about how to reconcile their ideals with membership in the \[Root.Federation.GetName\].

**Condition** (this text is used if):

- Is Authoritarian
- **Target "dispute winner":**
  - Is Egalitarian

## Options (3)

1. We cannot compromise on our values.
2. We shall keep our silence in the interest of unity.
3. Recall \[dispute_loser_envoy.GetHerHim\] to \[Root.GetName\] for retraining.

## Option 1 of 3: We cannot compromise on our values.

Button text key: `envoy_events.17.A`

### Effects

- ***Behind the scenes:***
  - **Target "dispute winner":**
    - Trigger event [envoy_events.18](https://www.stnewhorizons.org/ai/events/envoy_events.18.md)

### Triggers events

- [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.18.md) (`envoy_events.18`)

## Option 2 of 3: We shall keep our silence in the interest of unity.

Button text key: `envoy_events.17.B`

### Effects

- **The federation:**
  - +25 Add Cohesion
- **If the following is true:**
  - Is Militarist
  - **Target "dispute winner":**
    - Is Pacifist
- **Then do:**
  - Apply modifier **"Federation Ideological Diffusion"** for 5400 days
- **Otherwise, if:**
  - Is Pacifist
  - **Target "dispute winner":**
    - Is Militarist
- **Then do:**
  - Apply modifier **"Federation Ideological Diffusion"** for 5400 days
- **Otherwise, if:**
  - Is Spiritualist
  - **Target "dispute winner":**
    - Is Materialist
- **Then do:**
  - Apply modifier **"Federation Ideological Diffusion"** for 5400 days
- **Otherwise, if:**
  - Is Materialist
  - **Target "dispute winner":**
    - Is Spiritualist
- **Then do:**
  - Apply modifier **"Federation Ideological Diffusion"** for 5400 days
- **Otherwise, if:**
  - Is Xenophile
  - **Target "dispute winner":**
    - Is Xenophobe
- **Then do:**
  - Apply modifier **"Federation Ideological Diffusion"** for 5400 days
- **Otherwise, if:**
  - Is Xenophobe
  - **Target "dispute winner":**
    - Is Xenophile
- **Then do:**
  - Apply modifier **"Federation Ideological Diffusion"** for 5400 days
- **Otherwise, if:**
  - Is Egalitarian
  - **Target "dispute winner":**
    - Is Authoritarian
- **Then do:**
  - Apply modifier **"Federation Ideological Diffusion"** for 5400 days
- **Otherwise, if:**
  - Is Authoritarian
  - **Target "dispute winner":**
    - Is Egalitarian
- **Then do:**
  - Apply modifier **"Federation Ideological Diffusion"** for 5400 days
- ***Behind the scenes:***
  - **Target "dispute winner":**
    - Trigger event [envoy_events.19](https://www.stnewhorizons.org/ai/events/envoy_events.19.md)

### Triggers events

- [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.19.md) (`envoy_events.19`)

## Option 3 of 3: Recall \[dispute_loser_envoy.GetHerHim\] to \[Root.GetName\] for retraining.

Button text: Recall \[dispute_loser_envoy.GetHerHim\] to \[Root.GetName\] for retraining. (key `envoy_events.17.C1`)

This button text is used if:

- Is not a Gestalt Consciousness

### Effects

- **Target "dispute loser envoy":**
  - Unassign leader
  - +1080 Set Cooldown

## Triggered By (1)

Events that fire this event:

- [`envoy_events.16`](https://www.stnewhorizons.org/ai/events/envoy_events.16.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.18.md) (`envoy_events.18`) - from option 1
- [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.19.md) (`envoy_events.19`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`envoy_events.16`](https://www.stnewhorizons.org/ai/events/envoy_events.16.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`envoy_events.16`](https://www.stnewhorizons.org/ai/events/envoy_events.16.md)
- depth 1: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.17.md) (`envoy_events.17`) <- **this event**
- depth 2: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.18.md) (`envoy_events.18`)
- depth 2: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.19.md) (`envoy_events.19`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
