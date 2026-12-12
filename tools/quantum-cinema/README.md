# QuantumCinema V3

Open QuantumCinemaV3.html locally in a WebGL 2 browser. No network access is needed. Append #learning to the address to start with the harbor. Other starting keys include #sensing, #semantic, #atom and #receiver.

The selected topic plays a 20-second loop. The first four seconds introduce the challenge, eight seconds illustrate the principle and eight seconds show the application. Use pause to read a caption. Reduced-motion mode starts paused. Static images of the principle are used if WebGL 2 is unavailable. All imagery and values are educational simulations.

## Scientific interpretation

1. Rail tunnel monitoring is a proposed use of anonymous sensing. A variational sensing circuit is depicted schematically. One sensor sends an alert bit using a separate ideal GHZ-based broadcast. The example outcomes 1, 0, 1, 1 have odd parity. They do not identify the sender. No physical tunnel detection or location estimation is claimed.
2. A swap and classical correction connect two quantum memories. The long arch indicates correlation.
3. Bell-state mixing with white noise illustrates concurrence and CHSH violation in one specific family of states.
4. A synthetic 12 × 12 flood observation is matched by Hamming distance to eight 6 × 6 templates expanded to the source resolution. Three basis qubits can convey the selected index, 110. Both ends share the codebook. The animation depicts ideal transmission. It makes no claim of quantum advantage. The reconstructed flood extent intersects three road cells.
5. An orthographic view of a 3D harbor stands in for satellite data. A second camera renders the chosen vessel to a texture used as the network input. The circuit, training pulses and detection boxes illustrate a workflow. No trained classifier runs in this preview.
6. EV route lengths are calculated from street geometry. The variational landscape represents the principle, independently of the two street paths.
7. Satellite distribution of probes supports local measurements followed by classical aggregation.
8. Frame alignment illustrates correction of known relative timing offsets with calibrated path delays.
9. Each vertex denotes a car-slot choice. Cars A and B use port 1. Cars C and D use port 2. A square for each port encodes conflicts by nearest-neighbor distances. An independent set cannot assign a car twice or double-book a port. A classical enumeration of 256 subsets returns A1, B2, C1, D2. Excitation and blockade are schematic, without a Hamiltonian solver or experimental run.
10. A four-level ladder and optical doublet illustrate RF reception. Ideal thresholding decodes an on-off signal.

## Files

Follow Claude-Code-V3.txt for integration. The ready-to-use runtime is quantum-cinema.js with THREE-LICENSE.txt. The editable modules are src/scenes.js for shared rendering and six principles, src/optics.js for anonymous sensing, neutral atoms and the RF bench, src/applications.js for all application sets, src/stories.js for captions and discrete calculations, and src/player.js for playback and layout. Run npm install and npm run build in this folder to regenerate the bundle and standalone page.
