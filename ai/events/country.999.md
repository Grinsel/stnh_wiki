# Comet Sighted

- **Type:** Event
- **ID:** `country.999`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.999](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Comet Sighted (text key `country.999.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `GFX_evt_atmospheric_entry` ([image](https://www.stnewhorizons.org/pictures/atmospheric_entry.webp))
- **Source file:** `country_events_2.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Depending on:**
  - Trigger: Has Ethic
  - **Fanatic Materialist:**
    - A small celestial object with pronounced gaseous and particulate tails was recently observed in the \[Root.Capital.GetStarName\] system. Its passing was uneventful.
  - **Fanatic Spiritualist:**
    - A light was seen moving in the night sky of \[Root.Capital.GetName\], its gentle arc standing in stark contrast to the slow revolution of the stars. The citizens of \[Root.Capital.GetName\] see it as proof of recognition by the powers that be, and a subtle blessing of our cause.
  - **Fanatic Militarist:**
    - A fierce plume of flame sears the heavens of \[Root.Capital.GetName\] as a comet skirts the upper stratosphere. The sheer power evident in its cosmic trajectory has made a profound impression on the capital's populace. They liken the intractability of its path to the inevitability of the \[Root.GetName\]'s ascension to galactic supremacy.
  - **Fanatic Pacifist:**
    - \[Root.GetSpeciesNamePlural\] are naturally curious, and the appearance of a comet in the sky above \[Root.Capital.GetName\] has sown a widespread sense of humility among our people. It is their fervent hope that wonders like this one will someday bring all beings of the galaxy together.
  - **Fanatic Xenophile:**
    - A comet blazes a trail across \[Root.Capital.GetName\]'s horizon, a bright envoy from distant stars. The \[Root.GetSpeciesName\] people find great joy in this reminder, vague as it is, that we are not alone in this universe. They are more supportive than ever of the \[Root.GetName\]'s ambition to greet the galaxy with open arms.
  - **Fanatic Xenophobe:**
    - A dread comet haunts the skies of \[Root.Capital.GetName\]. Its implacable arc is a harsh reminder to the \[Root.GetSpeciesName\] that we are not alone, and that unknowable horrors from beyond the stars may be closer than they appear. We must take this as a sign to remain ever vigilant against alien influence.
  - **Fanatic Authoritarian:**
    - Groups of \[Root.GetSpeciesNamePlural\] watched a comet streak across the sky of \[Root.Capital.GetName\]. The appearance of this lonely stellar object caused seemingly disproportionate distress, and \[Root.GetSpeciesName\] turned to \[Root.GetSpeciesName\] for assurance that they are not alone. They are convinced that this is a sign of coming isolation and splintering of \[Root.GetSpeciesAdj\] society.
  - **Fanatic Egalitarian:**
    - A lone, proud comet soars through the \[Root.Capital.GetStarName\] system, clearly visible from \[Root.Capital.GetName\]. It forges its own path through the cosmos, vibrant and ever undeterred. This is the ideal which all \[Root.GetSpeciesNamePlural\] strive for.
  - **Fanatic Collectivist:**
    - A comet of significant mass has been detected passing through the \[Root.Capital.GetStarName\] system, clearly visible from \[Root.Capital.GetName\]. Its resources could prove of use to the Collective.
  - **Gestalt Consciousness:**
    - **If the following is true:**
      - Has authority type **Machine Intelligence**
    - **Then do:**
      - Planetside \[Root.GetSpeciesNamePlural\] units on \[Root.Capital.GetName\] report the sighting of a small, icy solar system body exhibiting outgassing at two hours, fifty-four minutes, eight seconds right ascension, ten-point-three degrees declination. The distance of the body has been triangulated at roughly three-point-seven-five astronomical units to the sun, and the size and visibility of the body's coma have been classified as noteworthy. The body's dimensions are calculated to be approximately five by ten by six kilometers. The sighting event concluded without incident.
  - **Fail text:**
    - A small celestial object with pronounced gaseous and particulate tails was recently observed in the \[Root.Capital.GetStarName\] system. Its passing was uneventful.

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **Not:** Country flag *"had_comet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"had_comet"*

## Options (11)

1. Return to primary operations.
2. It is a good omen.
3. It is a good omen.
4. To victory.
5. Indeed.
6. Acknowledged.
7. Tremendous.
8. It is an omen.
9. Alarming.
10. It is a good omen.
11. Received.

## Option 1 of 11: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- **Exclusive Trigger:**
  - Is an Assimilator empire
- **Gain monthly resources (scaled):**
  - Resource: Minerals
  - `value = 6`
  - `min = 10`
  - `max = 40`

## Option 2 of 11: It is a good omen.

Button text key: `country.999.a`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Pacifist** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Fanatic Authoritarian** ethic
  - Has **Fanatic Egalitarian** ethic
  - Has **Fanatic Materialist** ethic
  - Has **Fanatic Spiritualist** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Fanatic Xenophile** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 10`
  - `max = 40`

## Option 3 of 11: It is a good omen.

Button text key: `country.999.a.pac`

### Shows if

The option is only shown if:

- Has **Fanatic Pacifist** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 10`
  - `max = 40`

## Option 4 of 11: To victory.

Button text key: `country.999.a.mil`

### Shows if

The option is only shown if:

- Has **Fanatic Militarist** ethic

### Effects

- **The capital planet:**
  - Apply modifier **"Comet Sighted"** for 1800 days

## Option 5 of 11: Indeed.

Button text key: `country.999.a.spirit`

### Shows if

The option is only shown if:

- Has **Fanatic Spiritualist** ethic

### Effects

- **The capital planet:**
  - Apply modifier **"Comet Sighted"** for 1800 days

## Option 6 of 11: Acknowledged.

Button text key: `country.999.a.material`

### Shows if

The option is only shown if:

- Has **Fanatic Materialist** ethic

## Option 7 of 11: Tremendous.

Button text key: `country.999.a.phile`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophile** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 10`
  - `max = 40`

## Option 8 of 11: It is an omen.

Button text key: `country.999.a.phobe`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic

### Effects

- **The capital planet:**
  - Apply modifier **"Comet Sighted"** for 1800 days

## Option 9 of 11: Alarming.

Button text key: `country.999.a.coll`

### Shows if

The option is only shown if:

- Has **Fanatic Authoritarian** ethic

### Effects

- **The capital planet:**
  - Apply modifier **"Comet Sighted"** for 1800 days

## Option 10 of 11: It is a good omen.

Button text key: `country.999.a.ind`

### Shows if

The option is only shown if:

- Has **Fanatic Egalitarian** ethic

### Effects

- **The capital planet:**
  - Apply modifier **"Comet Sighted"** for 1800 days

## Option 11 of 11: Received.

Button text key: `country.999.a.mach`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 10`
  - `max = 40`

## Flags set by this event

`had_comet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
