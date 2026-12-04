# \[From.GetName\] Diagnosed

- **Type:** Event
- **ID:** `STH_disease.100`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.100](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[From.GetName\] Diagnosed (text key `STH_disease.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_disease_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

Peace and long life may be that which all \[From.Species.GetName\]s strive for, but it is not guaranteed.

\[From.GetTitle\] \[From.GetName\] has been diagnosed with Bendii Syndrome, a degenerative neurological illness affecting a minority of \[From.Species.GetName\]s.

Characterised by wasting, weakness, fatigue, fever and a gradual but accelerating loss of emotional control, victims are prone to sudden bursts of emotion.

## Description variant 2 of 6

The twenty-third rule of acquisition states that 'nothing is more important than your health... except for your money'.

\[From.GetTitle\] \[From.GetName\] has come to question the truth to this rule after \[From.GetSheHe\] was diagnosed with early stage Dorek Syndrome, a fatal autoimmune disease affecting just one in five million \[From.Species.GetName\].

With only a short time left, \[From.GetName\] prepares to put \[From.GetHerHis\] financial affairs in order. \[Root.GetRulerTitle\] \[Root.GetRulerName\] has communicated the sympathies of the \[Root.GetName\], and offered to oversee the auction of \[From.GetName\]'s vacuum-desiccated remains. For a reasonable fee of course.

## Description variant 3 of 6

\[From.GetTitle\] \[From.GetName\] has been diagnosed with early stage Dorek Syndrome, a fatal auto-immune disease affecting just one in five million \[From.Species.GetName\].

With only a short time left, \[From.GetName\] prepares to put \[From.GetHerHis\] affairs in order. \[Root.GetRulerTitle\] \[Root.GetRulerName\] has communicated the sympathies of the \[Root.GetName\].

## Description variant 4 of 6

All who serve the state hope to do so for many years. At the age of ascension, molars are given to the Bureau of Identification safe in the knowledge the state sees all and knows all.

The state has long known that \[From.GetName\] carried a genetic predisposition to develop Yarim-Fel Syndrome, \[From.GetHerHis\] operators, monitors and administrators have long been aware. Now, with \[From.GetHerHis\] latest mandatory monthly blood test, it is certain.

None doubt that \[From.GetName\] will continue to do \[From.GetHerHis\] duty; continue to the best of \[From.GetHerHis\] ability until \[From.GetSheHe\] can do no more.

## Description variant 5 of 6

\[From.GetTitle\] \[From.GetName\] has been diagnosed with late stage Yarim Fel Syndrome, a fatal auto-immune disease affecting \[From.Species.GetName\]s.

With only a short time left, \[From.GetName\] prepares to put \[From.GetHerHis\] affairs in order. \[Root.GetRulerTitle\] \[Root.GetRulerName\] has communicated the sympathies of the \[Root.GetName\].

## Description variant 6 of 6

Following \[From.GetHerHis\] yearly physical, \[From.GetTitle\] \[From.GetName\] has been diagnosed with a structural defect in \[From.GetHerHis\] parietal lobe. While the defect is small, exposed only after a level-4 neurographic scan was performed, it could potentially develop into a number of neurological disorders.

\[From.GetName\] is reassured that \[From.GetSheHe\] is in no immediate danger, but that \[From.GetSheHe\] will require more frequent testing as a result of the diagnosis.

## Trigger Conditions

The event can only fire if:

- The source exists
- **None of the following:**
  - **Any Pool Leader:**
    - Is the same as The root scope -> The source
- Is not an Assimilator
- Is Infester: **no**

## Options (7)

1. Most unfortunate.
2. The Blessed Exchequer awaits \[From.GetHerHim\].
3. Unfortunate.
4. \[From.GetSheHeCap\] has served the \[Root.GetName\] well.
5. Unfortunate.
6. Unfortunate.
7. Unfortunate.

## Option 1 of 7: Most unfortunate.

Button text key: `STH_disease.100.bendii`

### Effects

- **Exclusive Trigger:**
  - **The source:**
    - Leader flag *"bendiiSyndrome"* is set
- **The source:**
  - Gain trait: **Bendii Syndrome**

## Option 2 of 7: The Blessed Exchequer awaits \[From.GetHerHim\].

Button text key: `STH_disease.100.dorek_fer`

### Effects

- **Exclusive Trigger:**
  - Country flag *"ferengi_alliance"* is set
  - **The source:**
    - Leader flag *"dorekSyndrome"* is set
- Tiny Fixed Energy Reward: **yes**
- **The source:**
  - **Kill leader:**
    - Show Notification: **yes**

## Option 3 of 7: Unfortunate.

Button text key: `STH_disease.100.dorek_all`

### Effects

- **Exclusive Trigger:**
  - **Not:** Country flag *"ferengi_alliance"* is set
  - **The source:**
    - Leader flag *"dorekSyndrome"* is set
- **The source:**
  - **Kill leader:**
    - Show Notification: **yes**

## Option 4 of 7: \[From.GetSheHeCap\] has served the \[Root.GetName\] well.

Button text key: `STH_disease.100.yarim_car`

### Effects

- **Exclusive Trigger:**
  - Country flag *"cardassian_union"* is set
  - **The source:**
    - Leader flag *"yarimFelSyndrome"* is set
- **The source:**
  - Gain trait: **Yarim Fel Syndrome**

## Option 5 of 7: Unfortunate.

Button text key: `STH_disease.100.yarim_all`

### Effects

- **Exclusive Trigger:**
  - **Not:** Country flag *"cardassian_union"* is set
  - **The source:**
    - Leader flag *"yarimFelSyndrome"* is set
- **The source:**
  - Gain trait: **Yarim Fel Syndrome**

## Option 6 of 7: Unfortunate.

Button text key: `STH_disease.100.irumodic`

### Effects

- **Exclusive Trigger:**
  - **The source:**
    - Leader flag *"irumodicSyndrome"* is set
- ***Behind the scenes:***
  - Trigger event [STH_disease.101](https://www.stnewhorizons.org/ai/events/STH_disease.101.md) after 1440 days (random delay up to 720 days)

### Triggers events

- [\[From.GetName\] Complications](https://www.stnewhorizons.org/ai/events/STH_disease.101.md) (`STH_disease.101`)

## Option 7 of 7: Unfortunate.

Button text key: `STH_disease.100.z`

## Triggered By (1)

Events that fire this event:

- [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Complications](https://www.stnewhorizons.org/ai/events/STH_disease.101.md) (`STH_disease.101`) - from option 6

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md)
- depth 1: [\[From.GetName\] Diagnosed](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) (`STH_disease.100`) <- **this event**
- depth 2: [\[From.GetName\] Complications](https://www.stnewhorizons.org/ai/events/STH_disease.101.md) (`STH_disease.101`)
- depth 3: [\[From.GetName\] Retires](https://www.stnewhorizons.org/ai/events/STH_disease.102.md) (`STH_disease.102`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
