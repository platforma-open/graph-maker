# @platforma-open/milaboratories.graph-maker.ui

## 1.6.0

### Patch Changes

- d60cdbb: Update the block SDK (model, UI, test) to 1.97.
- Updated dependencies [761720d]
- Updated dependencies [d60cdbb]
  - @platforma-open/milaboratories.graph-maker.model@1.6.0

## 1.5.8

### Patch Changes

- @platforma-open/milaboratories.graph-maker.model@1.5.8

## 1.5.7

### Patch Changes

- 54af7ed: update dependencies
- Updated dependencies [54af7ed]
  - @platforma-open/milaboratories.graph-maker.model@1.5.7

## 1.5.6

### Patch Changes

- cc4a0b5: Update SDK dependencies
- Updated dependencies [cc4a0b5]
  - @platforma-open/milaboratories.graph-maker.model@1.5.6

## 1.5.5

### Patch Changes

- 185c99f: update dependencies
  - @platforma-open/milaboratories.graph-maker.model@1.5.5

## 1.5.4

### Patch Changes

- cf3b131: update sdk dependencies
- Updated dependencies [cf3b131]
- Updated dependencies [726ae3f]
  - @platforma-open/milaboratories.graph-maker.model@1.5.4

## 0.4.3

### Patch Changes

- 03096df: update sdk dependencies
- Updated dependencies [03096df]
  - @platforma-open/milaboratories.graph-maker.model@1.3.3

## 0.4.2

### Patch Changes

- bee1110: update sdk
- Updated dependencies [bee1110]
  - @platforma-open/milaboratories.graph-maker.model@1.3.2

## 0.4.1

### Patch Changes

- 6116193: update sdk
- Updated dependencies [6116193]
  - @platforma-open/milaboratories.graph-maker.model@1.3.1

## 0.4.0

### Minor Changes

- 374a0a9: Migrate to the block-tools structurer and to BlockModelV3.

  - Adopt the tool-managed layout (oxlint/oxfmt, managed tsconfig/turbo/catalog) and
    complete the SDK upgrade (model/ui-vue 1.83, workflow-tengo 6, tengo-builder 4,
    block-tools 2.15).
  - Upgrade @milaboratories/graph-maker to 1.8.0.
  - Migrate the model from the legacy V1 API to BlockModelV3. The multi-graph page
    list is unified UI-only state carried over by a one-time legacy upgrader; args
    project to an empty object. The graph-maker plugin is intentionally not adopted
    (the multi-graph plugin is not yet available).
  - UI bindings move from app.model.ui to app.model.data; the app uses defineAppV3.
  - Adopt structure v2: the block package becomes a slim facade (block/src/index.ts,
    from-pack-v2 pointer) and the block declares its mandatory kind.
  - Declare the block kind's init-params contract: a project template seeds graph
    pages by id, label, chart type, layer template and data mapping. Source ids
    travel taken apart rather than as canonical strings, so the SDK can repoint the
    references inside column ids at the new project's blocks; init rebuilds them
    canonically. The rest of GraphMakerState is per-view bookkeeping and does not
    travel, and neither does per-view bookkeeping — the open tab, the zoom, the lasso,
    or `usedDefaultOptions`, which would stop the new project's defaults being applied.
    The reader's chart settings (axes, layers, statistics) travel whole rather
    than as a difference from the chart type's defaults: those defaults come from a
    graph-maker module a block model cannot bundle, so a seeded page keeps the defaults
    of the day it was exported. Colour mappings travel as a list keyed by the source
    taken apart, not by the id string graph-maker keys them with, so the column or axis
    each colour was chosen for is repointed at the new project rather than naming a block
    that is not there.

### Patch Changes

- Updated dependencies [374a0a9]
  - @platforma-open/milaboratories.graph-maker.model@1.3.0

## 0.3.94

### Patch Changes

- 67b6551: update graph-maker version

## 0.3.93

### Patch Changes

- 9943b3a: update graph-maker version

## 0.3.92

### Patch Changes

- e5ba24d: Add Selection Plot option
- Updated dependencies [e5ba24d]
  - @platforma-open/milaboratories.graph-maker.model@1.2.19

## 0.3.91

### Patch Changes

- 2b241dd: update dependencies

## 0.3.90

### Patch Changes

- d9a8a8c: Update sdk version

## 0.3.89

### Patch Changes

- 384253e: update graph-maker version

## 0.3.88

### Patch Changes

- 4266e6b: update dependencies and build tools
- Updated dependencies [4266e6b]
  - @platforma-open/milaboratories.graph-maker.model@1.2.18

## 0.3.87

### Patch Changes

- c3ed68f: update dependencies

## 0.3.86

### Patch Changes

- 79d0df7: update graph-maker version

## 0.3.85

### Patch Changes

- 5b5c967: update dependencies

## 0.3.84

### Patch Changes

- aa074e0: update graph-maker version

## 0.3.83

### Patch Changes

- f09945a: update dependencies

## 0.3.82

### Patch Changes

- 0733d15: dependencies update revert
- Updated dependencies [0733d15]
  - @platforma-open/milaboratories.graph-maker.model@1.2.17

## 0.3.81

### Patch Changes

- 1f936aa: update dependencies
- Updated dependencies [1f936aa]
  - @platforma-open/milaboratories.graph-maker.model@1.2.16

## 0.3.80

### Patch Changes

- 1eb61c6: update dependencies
- Updated dependencies [1eb61c6]
  - @platforma-open/milaboratories.graph-maker.model@1.2.15

## 0.3.79

### Patch Changes

- d68039a: update graph-maker version

## 0.3.78

### Patch Changes

- 970eb94: fix loading
- Updated dependencies [970eb94]
  - @platforma-open/milaboratories.graph-maker.model@1.2.14

## 0.3.77

### Patch Changes

- 2faeee0: update graph-maker version
- Updated dependencies [2faeee0]
  - @platforma-open/milaboratories.graph-maker.model@1.2.13

## 0.3.76

### Patch Changes

- e41f896: update graph-maker version
- Updated dependencies [e41f896]
  - @platforma-open/milaboratories.graph-maker.model@1.2.12

## 0.3.75

### Patch Changes

- 29a20b6: update loader and dependencies

## 0.3.74

### Patch Changes

- 4116ba2: update graph-maker version

## 0.3.73

### Patch Changes

- 917b5a4: update graph-maker version

## 0.3.72

### Patch Changes

- ca7eadc: update dependencies

## 0.3.71

### Patch Changes

- 0a61b5e: update graph-maker version

## 0.3.70

### Patch Changes

- 9274aa2: update graph-maker version

## 0.3.69

### Patch Changes

- a5d19cc: update graph-maker version

## 0.3.68

### Patch Changes

- 6350470: update graph-maker version

## 0.3.67

### Patch Changes

- cf71a37: update graph-maker version

## 0.3.66

### Patch Changes

- eb350e1: fix chart deleting

## 0.3.65

### Patch Changes

- 166d08c: update graph-maker version

## 0.3.64

### Patch Changes

- 0d2833c: update graph-maker version

## 0.3.63

### Patch Changes

- 6999747: update graph-maker version

## 0.3.62

### Patch Changes

- c6f0ad0: update graph-maker version

## 0.3.61

### Patch Changes

- a1cb2f7: update graph-maker version

## 0.3.60

### Patch Changes

- 313688f: technical release
- b00944f: technical release
- 0d8ea0e: technical release
- Updated dependencies [313688f]
- Updated dependencies [b00944f]
- Updated dependencies [0d8ea0e]
  - @platforma-open/milaboratories.graph-maker.model@1.2.11

## 0.3.59

### Patch Changes

- e09eff8: update graph-maker version

## 0.3.58

### Patch Changes

- a45327f: update graph-maker version

## 0.3.57

### Patch Changes

- 9088610: update dependencies
- Updated dependencies [9088610]
- Updated dependencies [87d9457]
  - @platforma-open/milaboratories.graph-maker.model@1.2.10

## 0.3.56

### Patch Changes

- d84334d: technical release
- Updated dependencies [d84334d]
  - @platforma-open/milaboratories.graph-maker.model@1.2.9

## 0.3.55

### Patch Changes

- 685b1d5: update graph-maker version

## 0.3.54

### Patch Changes

- eb83bab: update graph-maker version

## 0.3.53

### Patch Changes

- ea96f22: update dependencies

## 0.3.52

### Patch Changes

- ad36bc7: update graph-maker version

## 0.3.51

### Patch Changes

- 08a4a3a: update graph-maker version
- 8cf0efd: update graph-maker version

## 0.3.50

### Patch Changes

- 7071258: update graph-maker version

## 0.3.49

### Patch Changes

- 0385fb2: update graph-maker version

## 0.3.48

### Patch Changes

- a30e6b1: update dependencies
- Updated dependencies [a30e6b1]
  - @platforma-open/milaboratories.graph-maker.model@1.2.8

## 0.3.47

### Patch Changes

- dfa379a: update graph-maker version

## 0.3.46

### Patch Changes

- c9d3236: add stacked area chart

## 0.3.45

### Patch Changes

- a4cfd51: update graph-maker version

## 0.3.44

### Patch Changes

- 62f4470: update graph-maker version

## 0.3.43

### Patch Changes

- 68d2759: update graph-maker

## 0.3.42

### Patch Changes

- 55fab75: global ts vite configs

## 0.3.41

### Patch Changes

- 37f45c4: update graph-maker version

## 0.3.40

### Patch Changes

- 273bc19: update graph-maker version

## 0.3.39

### Patch Changes

- 6aea13e: update graph-maker version

## 0.3.38

### Patch Changes

- 0f9a852: update dependencies

## 0.3.37

### Patch Changes

- 8be42f7: update graph-maker version

## 0.3.36

### Patch Changes

- e40cc8b: update graph-maker version

## 0.3.35

### Patch Changes

- 45ed65f: update graph-maker version

## 0.3.34

### Patch Changes

- b1442de: update graph-maker version

## 0.3.33

### Patch Changes

- Updated dependencies [696f082]
  - @platforma-open/milaboratories.graph-maker.model@1.2.7

## 0.3.32

### Patch Changes

- ff6ed80: update dependencies

## 0.3.31

### Patch Changes

- 36e968c: update graph-maker version

## 0.3.30

### Patch Changes

- 0737afd: update graph-maker version

## 0.3.29

### Patch Changes

- e8010e0: update graph-maker version

## 0.3.28

### Patch Changes

- 519b627: update graph-maker version

## 0.3.27

### Patch Changes

- bee7ed1: update graph-maker version

## 0.3.26

### Patch Changes

- 7029cd6: update graph-maker version

## 0.3.25

### Patch Changes

- 2c9aff9: update graph-maker version

## 0.3.24

### Patch Changes

- c1e6aab: update graph-maker version

## 0.3.23

### Patch Changes

- 0e694fb: update graph-maker version

## 0.3.22

### Patch Changes

- 892322d: update graph-maker version

## 0.3.21

### Patch Changes

- 9165782: allow metadata in data inputs

## 0.3.20

### Patch Changes

- 0e19c72: update graph-maker version

## 0.3.19

### Patch Changes

- 43d206d: update graph-maker version

## 0.3.18

### Patch Changes

- f9de3ba: add logo layer

## 0.3.17

### Patch Changes

- b41cab6: add loading to main page

## 0.3.16

### Patch Changes

- 1243508: update dependencies
- Updated dependencies [1243508]
  - @platforma-open/milaboratories.graph-maker.model@1.2.6

## 0.3.15

### Patch Changes

- 885ab92: update dependencies
- Updated dependencies [885ab92]
  - @platforma-open/milaboratories.graph-maker.model@1.2.5

## 0.3.14

### Patch Changes

- b0ecb81: update graph-maker version

## 0.3.13

### Patch Changes

- 9750fde: add canvas-scatterplot to new graph page

## 0.3.12

### Patch Changes

- ded97f5: add bubble plot

## 0.3.11

### Patch Changes

- 8b2ee8e: add histogram, style fixed for new graph page

## 0.3.10

### Patch Changes

- 626b44d: new graph button
- Updated dependencies [626b44d]
  - @platforma-open/milaboratories.graph-maker.model@1.2.4

## 0.3.9

### Patch Changes

- 470e969: update graph-maker version

## 0.3.8

### Patch Changes

- 9c67b2a: update graph-maker version

## 0.3.7

### Patch Changes

- 877dc37: update graph-maker version

## 0.3.6

### Patch Changes

- 7abbfa6: update graph-maker version
- 7abbfa6: update graph-maker version

## 0.3.5

### Patch Changes

- 4bb138d: add heatmap + dendro template
- Updated dependencies [4bb138d]
  - @platforma-open/milaboratories.graph-maker.model@1.2.3

## 0.3.4

### Patch Changes

- 21ea27d: update dependencies

## 0.3.3

### Patch Changes

- 59abd3d: update graph-maker version

## 0.3.2

### Patch Changes

- 77056ac: update dependencies

## 0.3.1

### Patch Changes

- eef8887: update graph-maker version

## 0.3.0

### Minor Changes

- 4ffcddf: chore: update ci wf

## 0.2.15

### Patch Changes

- e689add: redesign
- 6448ec4: new graph page redesign

## 0.2.14

### Patch Changes

- a9c8e94: update dependencies

## 0.2.13

### Patch Changes

- b753e49: update dependencies

## 0.2.12

### Patch Changes

- 24f6b2e: update graph-maker version

## 0.2.11

### Patch Changes

- 54ba316: update graph-maker component interface
- Updated dependencies [db01bb7]
- Updated dependencies [54ba316]
  - @platforma-open/milaboratories.graph-maker.model@1.2.2

## 0.2.10

### Patch Changes

- e2a8ae5: fix uikit version

## 0.2.9

### Patch Changes

- e2dcfe0: update graph-maker

## 0.2.8

### Patch Changes

- 21fb9d7: fix heatmap dimensions (update graph-maker version)

## 0.2.7

### Patch Changes

- 92b1daf: update dependencies

## 0.2.6

### Patch Changes

- e9f2c1f: loading in graph-maker

## 0.2.5

### Patch Changes

- 43fdf46: update dependencies
- 268185c: update graph-maker

## 0.2.4

### Patch Changes

- 7abd557: update graph-maker api

## 0.2.3

### Patch Changes

- a1be7d7: graph-maker update

## 0.2.2

### Patch Changes

- 6503b4f: update new graph page styles, fix pframe import
- Updated dependencies [6503b4f]
  - @platforma-open/milaboratories.graph-maker.model@1.2.1

## 0.2.1

### Patch Changes

- 6819c7c: update new graph page
- 4ec0920: update new graph page

## 0.2.0

### Minor Changes

- 4315b83: rename packages and clean up

### Patch Changes

- Updated dependencies [4315b83]
  - @platforma-open/milaboratories.graph-maker.model@1.2.0

## 0.1.3

### Patch Changes

- c6593cd: update graph-maker interface

## 0.1.2

### Patch Changes

- 2ac892d: minor layout fixes

## 0.1.1

### Patch Changes

- 645c3d1: minor update
- 2265cc9: minor update
- Updated dependencies [645c3d1]
- Updated dependencies [2265cc9]
  - @platforma-open/milaboratories.graph-maker.model@1.1.1

## 0.1.0

### Minor Changes

- 6d9b91d: block publication

### Patch Changes

- Updated dependencies [6d9b91d]
  - @platforma-open/milaboratories.graph-maker.model@1.1.0
