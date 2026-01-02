import React from 'react';
import { 
  PageBackground, Container, Header, Section, SubSection, SubSubSection,
  DefinitionBox, ExampleBox, DiagramBox, KeyPoint, MemoryTip, Analogy, Formula, TOCLink 
} from './components/ui';
import { PeriodicTable } from './components/PeriodicTable';

const App: React.FC = () => {
  const scrollToTOC = () => {
    const tocElement = document.getElementById('toc');
    if (tocElement) {
      tocElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <PageBackground>
      <Container>
        <Header />

        {/* Table of Contents */}
        <div id="toc" className="bg-[#f5f5f5] p-4 md:p-6 rounded-lg my-6 md:my-8 scroll-mt-6">
          <h2 className="text-[#667eea] text-xl md:text-2xl font-bold mb-5 flex items-center">
            <span className="mr-2">📑</span> Table of Contents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
            <TOCLink href="#section1" strong="Section 1:" label="Introduction to Chemical Bonding" />
            <TOCLink href="#section2" strong="Section 2:" label="Understanding Atoms" />
            <TOCLink href="#section3" strong="Section 3:" label="The Periodic Table" />
            <TOCLink href="#section4" strong="Section 4:" label="Atomic Numbers and Subatomic Particles" />
            <TOCLink href="#section5" strong="Section 5:" label="Electronic Structure and Shells" />
            <TOCLink href="#section6" strong="Section 6:" label="Diagrammatic Representation" />
            <TOCLink href="#section7" strong="Section 7:" label="Shell Notation" />
            <TOCLink href="#section8" strong="Section 8:" label="Stability and Noble Gases" />
            <TOCLink href="#section9" strong="Section 9:" label="Duplet Configuration" />
            <TOCLink href="#section10" strong="Section 10:" label="Octet Configuration" />
            <TOCLink href="#section11" strong="Section 11:" label="Types of Chemical Bonds" />
            <TOCLink href="#section12" strong="Section 12:" label="Ionic Bonding (Electrovalent)" />
            <TOCLink href="#section13" strong="Section 13:" label="Covalent Bonding (Molecular)" />
            <TOCLink href="#section14" strong="Section 14:" label="Metallic Bonding" />
            <TOCLink href="#section15" strong="Section 15:" label="Intermolecular Forces" />
            <TOCLink href="#section16" strong="Section 16:" label="Structures and Properties" />
            <TOCLink href="#section17" strong="Section 17:" label="Coordinate Bonding (Dative)" />
            <TOCLink href="#section18" strong="Section 18:" label="Shapes of Molecules (VSEPR Theory)" />
            <TOCLink href="#section19" strong="Section 19:" label="Electronegativity and Polarity" />
            <TOCLink href="#section20" strong="Section 20:" label="Bond Energy and Strength" />
            <TOCLink href="#section21" strong="Section 21:" label="Sigma (σ) and Pi (π) Bonds" />
            <TOCLink href="#section22" strong="Section 22:" label="Hybridization (Mixing Orbitals)" />
          </div>
        </div>

        {/* SECTION 1 */}
        <Section id="section1" title="Section 1: Introduction to Chemical Bonding">
          <SubSection title="1.1 What Are Chemical Bonds?">
            <DefinitionBox>
              <strong>Definition:</strong> Chemical bonds are forces of attraction that hold atoms together.
            </DefinitionBox>
            
            <p className="mb-4">Imagine you have two magnets. When you bring them close together, they stick to each other. That &quot;sticking force&quot; is similar to what happens between atoms. Chemical bonds are the invisible &quot;glue&quot; that keeps atoms connected to form molecules and compounds.</p>
            
            <KeyPoint>
              ⚡ <strong>Key Point:</strong> Chemical bonds = Forces of attraction between atoms
            </KeyPoint>
            
            <Analogy>
              Think of chemical bonds like friendships between people. Just as friends hold relationships together through shared interests and mutual attraction, atoms hold together through shared or transferred electrons.
            </Analogy>
          </SubSection>

          <SubSection title="1.2 Why Do Atoms Form Bonds?">
            <p className="mb-4">Atoms are like people who want to feel complete and stable. Most atoms are not stable when they are alone. They form bonds with other atoms to achieve stability.</p>
            
            <KeyPoint>
              🎯 <strong>Main Reason:</strong> Atoms form bonds to attain STABILITY
            </KeyPoint>
            
            <ExampleBox>
              <strong>Example:</strong> Think of a puzzle piece. A single piece alone doesn&apos;t complete the picture. But when pieces connect together, they form a complete, stable picture. Similarly, atoms connect to become stable.
            </ExampleBox>
          </SubSection>

          <SubSection title="1.3 What Does &quot;Stability&quot; Mean for Atoms?">
            <p className="mb-4">In chemistry, stability means having a full outermost electron shell. There are two ways atoms achieve this:</p>
            
            <SubSubSection title="1.3.1 Duplet Configuration">
              <p className="mb-2"><strong>Duplet</strong> means having <strong>2 electrons</strong> in the outermost shell.</p>
              <p>This applies mainly to very small atoms like Hydrogen (H) and Helium (He).</p>
            </SubSubSection>

            <SubSubSection title="1.3.2 Octet Configuration">
              <p className="mb-2"><strong>Octet</strong> means having <strong>8 electrons</strong> in the outermost shell.</p>
              <p>This is like the word &quot;octopus&quot; (8 legs). Most atoms want 8 electrons in their outer shell to be stable.</p>
            </SubSubSection>
            
            <MemoryTip>
              💡 <strong>Memory Tip:</strong> <br />
              Duplet = 2 (like a DUO - two people)<br />
              Octet = 8 (like OCTOpus - eight legs)
            </MemoryTip>
          </SubSection>
        </Section>

        {/* SECTION 2 */}
        <Section id="section2" title="Section 2: Understanding Atoms - The Building Blocks">
          <SubSection title="2.1 What Are Atoms?">
            <DefinitionBox>
              <strong>Definition:</strong> Atoms are the smallest particles of an element that can take part in a chemical reaction.
            </DefinitionBox>
            
            <p className="mb-4">Everything around you - water, air, your body, your phone - is made of tiny particles called atoms. They are so small that millions of them can fit on the head of a pin!</p>
            
            <Analogy>
              If a beach ball represented an atom, the nucleus (center) would be like a tiny grain of sand in the middle, and the electrons would be like invisible clouds around it.
            </Analogy>
          </SubSection>
          
          <SubSection title="2.2 Atoms vs Elements">
            <p className="mb-2">An <strong>element</strong> is a pure substance made of only one type of atom. For example:</p>
            <ul className="list-disc ml-8 mb-4 space-y-2">
              <li><strong>Hydrogen (H)</strong> is an element</li>
              <li>The smallest particle of hydrogen is called a <strong>hydrogen atom</strong></li>
              <li>So: Element = Collection of the same atoms</li>
              <li>Atom = Single smallest particle of that element</li>
            </ul>
            
            <ExampleBox>
              <strong>Example:</strong><br />
              🌳 Forest (Element) = Many trees<br />
              🌲 Tree (Atom) = Single unit of the forest<br />
              Similarly:<br />
              ⚛️ Carbon Element = Many carbon atoms<br />
              ⚛️ Carbon Atom = Single unit of carbon
            </ExampleBox>
          </SubSection>
        </Section>

        {/* SECTION 3 */}
        <Section id="section3" title="Section 3: The Periodic Table - The Map of Elements">
          <SubSection title="3.1 What Is the Periodic Table?">
            <p className="mb-4">The Periodic Table is like a &quot;map&quot; or &quot;directory&quot; of all known elements. It organizes elements in a very smart way so we can understand their properties and how they behave.</p>
            
            <KeyPoint>
              📊 Currently, there are 118 known elements, but for high school chemistry, we focus on the <strong>first 20 elements</strong>.
            </KeyPoint>
          </SubSection>
          
          <SubSection title="3.2 The First 20 Elements">
            <DiagramBox title="First 20 Elements of the Periodic Table">
              <PeriodicTable />
            </DiagramBox>
            
            <MemoryTip>
              💡 <strong>Memory Trick:</strong> <br />
              &quot;Happy Henry Lives Beside Boron Cottage, Near Our Friend Nelly Nancy&apos;s Majestic Aluminum Silicon Palace, Surely Claiming Artistic Kitchen Cabinets&quot;<br />
              (H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca)
            </MemoryTip>
          </SubSection>
          
          <SubSection title="3.3 How Elements Are Arranged">
            <p className="mb-4">Elements in the periodic table are arranged based on their <strong>atomic number</strong>, which increases from left to right and top to bottom.</p>
            
            <div className="overflow-x-auto my-5 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[500px]">
                <thead>
                  <tr>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Element</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Symbol</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Atomic Number</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">Hydrogen</td>
                    <td className="p-3 pl-4">H</td>
                    <td className="p-3 pl-4">1</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">Helium</td>
                    <td className="p-3 pl-4">He</td>
                    <td className="p-3 pl-4">2</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">Lithium</td>
                    <td className="p-3 pl-4">Li</td>
                    <td className="p-3 pl-4">3</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-3 pl-4">...and so on</td>
                    <td className="p-3 pl-4">...</td>
                    <td className="p-3 pl-4">...</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </SubSection>
        </Section>

        {/* SECTION 4 */}
        <Section id="section4" title="Section 4: Atomic Numbers and Subatomic Particles">
          <SubSection title="4.1 What Is Atomic Number?">
            <DefinitionBox>
              <strong>Atomic Number:</strong> The number of protons in the nucleus of an atom. It defines what element the atom is.
            </DefinitionBox>
            
            <p className="mb-4">Think of atomic number as an element&apos;s &quot;ID number&quot; - it&apos;s unique to each element.</p>
            
            <ExampleBox>
              <strong>Example:</strong><br />
              Carbon has atomic number 6 → It has 6 protons<br />
              Oxygen has atomic number 8 → It has 8 protons<br />
              Sodium has atomic number 11 → It has 11 protons
            </ExampleBox>
          </SubSection>
          
          <SubSection title="4.2 The Three Subatomic Particles (PEN)">
            <p className="mb-4">Every atom is made of three main particles. Remember them as <strong>PEN</strong>:</p>
            
            <div className="overflow-x-auto my-5 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[600px]">
                <thead>
                  <tr>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Particle</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Symbol</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Charge</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Location</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Mass</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4"><strong>P</strong>roton</td>
                    <td className="p-3 pl-4">p</td>
                    <td className="p-3 pl-4">Positive (+1)</td>
                    <td className="p-3 pl-4">Nucleus (center)</td>
                    <td className="p-3 pl-4">1 amu</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4"><strong>E</strong>lectron</td>
                    <td className="p-3 pl-4">e</td>
                    <td className="p-3 pl-4">Negative (-1)</td>
                    <td className="p-3 pl-4">Shells (around nucleus)</td>
                    <td className="p-3 pl-4">Almost 0 (1/1840 amu)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4"><strong>N</strong>eutron</td>
                    <td className="p-3 pl-4">n</td>
                    <td className="p-3 pl-4">Neutral (0)</td>
                    <td className="p-3 pl-4">Nucleus (center)</td>
                    <td className="p-3 pl-4">1 amu</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <DiagramBox title="Structure of an Atom">
              <p className="text-base md:text-[1.1em] leading-loose text-left max-w-xs mx-auto">
                <strong>Nucleus (Center):</strong><br />
                🔴 Protons (+) <br />
                ⚪ Neutrons (neutral)<br /><br />
                <strong>Shells (Around Nucleus):</strong><br />
                ⚫ Electrons (-) moving in circular paths
              </p>
            </DiagramBox>
            
            <MemoryTip>
              💡 <strong>Memory Tip:</strong> Use &quot;PEN&quot; to remember:<br />
              <strong>P</strong>roton = <strong>P</strong>ositive<br />
              <strong>E</strong>lectron = n<strong>E</strong>gative<br />
              <strong>N</strong>eutron = <strong>N</strong>eutral (no charge)
            </MemoryTip>
          </SubSection>
          
          <SubSection title="4.3 Important Rules for Neutral Atoms">
            <KeyPoint>
              ⚡ <strong>Critical Rule:</strong> For neutral atoms (atoms with no charge):<br />
              <Formula>Number of Protons = Number of Electrons</Formula>
            </KeyPoint>
            
            <p className="mb-2">This is VERY important! In chemical bonding, we mostly care about electrons because:</p>
            <ul className="list-disc ml-8 mb-4 space-y-2">
              <li>Electrons are involved in forming bonds</li>
              <li>Protons stay in the nucleus and don&apos;t participate in bonding</li>
              <li>Neutrons don&apos;t participate in bonding either</li>
            </ul>
            
            <ExampleBox>
              <strong>Example - Carbon Atom:</strong><br />
              Atomic Number = 6<br />
              → Number of Protons = 6<br />
              → Number of Electrons = 6 (because it&apos;s neutral)<br /><br />
              
              <strong>Example - Sodium Atom:</strong><br />
              Atomic Number = 11<br />
              → Number of Protons = 11<br />
              → Number of Electrons = 11 (because it&apos;s neutral)
            </ExampleBox>
          </SubSection>
        </Section>

        {/* SECTION 5 */}
        <Section id="section5" title="Section 5: Electronic Structure and Shells">
          <SubSection title="5.1 What Are Electron Shells?">
            <p className="mb-4">Electrons don&apos;t just float randomly around the nucleus. They are organized in specific layers called <strong>shells</strong> or <strong>energy levels</strong>.</p>
            
            <Analogy>
              Think of shells like the floors of a building:<br />
              • Ground floor = 1st shell (K shell)<br />
              • 1st floor = 2nd shell (L shell)<br />
              • 2nd floor = 3rd shell (M shell)<br />
              Electrons &quot;live&quot; on different floors based on their energy.
            </Analogy>
          </SubSection>
          
          <SubSection title="5.2 Names and Capacity of Shells">
            <div className="overflow-x-auto my-5 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[500px]">
                <thead>
                  <tr>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Shell Number</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Shell Name</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Maximum Electrons</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">1st Shell</td>
                    <td className="p-3 pl-4">K Shell</td>
                    <td className="p-3 pl-4">2 electrons (maximum)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">2nd Shell</td>
                    <td className="p-3 pl-4">L Shell</td>
                    <td className="p-3 pl-4">8 electrons (maximum)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">3rd Shell</td>
                    <td className="p-3 pl-4">M Shell</td>
                    <td className="p-3 pl-4">8 electrons (maximum)*</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">4th Shell</td>
                    <td className="p-3 pl-4">N Shell</td>
                    <td className="p-3 pl-4">8 electrons (maximum)*</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <KeyPoint>
              ⚡ <strong>Important Rules:</strong><br />
              1. The first shell (K) holds maximum 2 electrons<br />
              2. Any other shell after K holds maximum 8 electrons<br />
              3. Fill shells from innermost to outermost (K → L → M → N)
            </KeyPoint>
            
            <p className="italic text-sm mt-4 text-gray-600">*Note: The M and N shells can actually hold more than 8 electrons in reality, but for O-Level chemistry and chemical bonding, we consider 8 as the maximum for simplicity.</p>
          </SubSection>
          
          <SubSection title="5.3 How to Fill Electrons in Shells">
            <SubSubSection title="5.3.1 The Filling Order">
              <p className="mb-2"><strong>Step 1:</strong> Fill the K shell first (maximum 2 electrons)</p>
              <p className="mb-2"><strong>Step 2:</strong> If electrons remain, fill the L shell (maximum 8 electrons)</p>
              <p className="mb-2"><strong>Step 3:</strong> If electrons still remain, fill the M shell (maximum 8 electrons)</p>
              <p><strong>Step 4:</strong> Continue with N shell if needed</p>
            </SubSubSection>

            <SubSubSection title="5.3.2 Step-by-Step Examples">
               <ExampleBox>
                 <strong>Example 1: Carbon (Atomic Number 6)</strong><br />
                 1. Total Electrons = 6<br />
                 2. Fill K shell: Takes 2 electrons. (Remaining: 6 - 2 = 4)<br />
                 3. Fill L shell: Takes the remaining 4 electrons.<br />
                 👉 <strong>Electronic Configuration: 2, 4</strong>
               </ExampleBox>

               <ExampleBox>
                 <strong>Example 2: Sodium (Atomic Number 11)</strong><br />
                 1. Total Electrons = 11<br />
                 2. Fill K shell: Takes 2. (Remaining: 9)<br />
                 3. Fill L shell: Takes 8. (Remaining: 9 - 8 = 1)<br />
                 4. Fill M shell: Takes the last 1.<br />
                 👉 <strong>Electronic Configuration: 2, 8, 1</strong>
               </ExampleBox>
               
               <ExampleBox>
                 <strong>Example 3: Calcium (Atomic Number 20)</strong><br />
                 1. Total Electrons = 20<br />
                 2. Fill K shell: Takes 2.<br />
                 3. Fill L shell: Takes 8.<br />
                 4. Fill M shell: Takes 8.<br />
                 5. Fill N shell: Takes the last 2.<br />
                 👉 <strong>Electronic Configuration: 2, 8, 8, 2</strong>
               </ExampleBox>
            </SubSubSection>
          </SubSection>

          <SubSection title="5.4 What Are Valence Electrons?">
             <DefinitionBox>
                <strong>Valence Electrons:</strong> The electrons present in the <strong>outermost</strong> shell of an atom.
             </DefinitionBox>
             <p className="mb-4">These are the most important electrons because they are responsible for chemical bonding!</p>
             
             <KeyPoint>
                🔑 <strong>The Golden Rule:</strong> <br/>
                Number of Valence Electrons = Group Number in Periodic Table
             </KeyPoint>

             <div className="overflow-x-auto my-5 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[500px]">
                <thead>
                  <tr>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Element</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Configuration</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Valence Electrons</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Group Number</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">Lithium (Li)</td>
                    <td className="p-3 pl-4">2, <strong>1</strong></td>
                    <td className="p-3 pl-4">1</td>
                    <td className="p-3 pl-4">Group I</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">Carbon (C)</td>
                    <td className="p-3 pl-4">2, <strong>4</strong></td>
                    <td className="p-3 pl-4">4</td>
                    <td className="p-3 pl-4">Group IV</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">Oxygen (O)</td>
                    <td className="p-3 pl-4">2, <strong>6</strong></td>
                    <td className="p-3 pl-4">6</td>
                    <td className="p-3 pl-4">Group VI</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4">Chlorine (Cl)</td>
                    <td className="p-3 pl-4">2, 8, <strong>7</strong></td>
                    <td className="p-3 pl-4">7</td>
                    <td className="p-3 pl-4">Group VII</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <Analogy>
               Imagine a house with a fence. When neighbors talk to each other, they talk over the fence (the outside). They don't go into the inner bedrooms to talk. <br/>
               Similarly, atoms interact using their <strong>outermost electrons (fence)</strong>, not the inner ones.
            </Analogy>
          </SubSection>
        </Section>

        {/* SECTION 6 */}
        <Section id="section6" title="Section 6: Diagrammatic Representation">
          <SubSection title="6.1 Dot-and-Cross Diagrams">
            <DefinitionBox>
              <strong>Dot-and-Cross Diagrams:</strong> Visual drawings that show the arrangement of electrons in an atom or ion.
            </DefinitionBox>
            <p className="mb-4">Instead of just writing numbers (like 2, 8, 1), chemists use drawings to show where electrons are located.</p>
            <ul className="list-disc ml-8 mb-4 space-y-2">
              <li>The <strong>Nucleus</strong> is represented by the element symbol in the center.</li>
              <li>The <strong>Shells</strong> are represented by circles around the symbol.</li>
              <li>The <strong>Electrons</strong> are represented by dots (●) or crosses (×) on the circles.</li>
            </ul>
          </SubSection>

          <SubSection title="6.2 Rules for Drawing Atoms">
            <KeyPoint>
              📏 <strong>Drawing Rule:</strong> Electrons are usually paired. Imagine a clock face or the four points of a compass (North, East, South, West).
            </KeyPoint>
            <p className="mb-4">For the first 4 electrons in a shell, place them singly at top, right, bottom, left. Then start pairing them up.</p>
            
            <ExampleBox>
              <strong>Order of filling a shell with 8 electrons:</strong><br/>
              1. ⬆️ Top (1)<br/>
              2. ➡️ Right (1)<br/>
              3. ⬇️ Bottom (1)<br/>
              4. ⬅️ Left (1)<br/>
              5. ⬆️ Pair at Top (2)<br/>
              6. ➡️ Pair at Right (2)<br/>
              7. ⬇️ Pair at Bottom (2)<br/>
              8. ⬅️ Pair at Left (2)<br/>
            </ExampleBox>
          </SubSection>

          <SubSection title="6.3 Visual Examples">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DiagramBox title="Hydrogen (Atomic No. 1)">
                  <div className="flex justify-center items-center h-40">
                    <div className="relative w-28 h-28 md:w-32 md:h-32 border-2 border-gray-400 rounded-full flex justify-center items-center">
                      <span className="font-bold text-xl">H</span>
                      {/* 1 Electron */}
                      <div className="absolute top-0 transform -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full text-white flex items-center justify-center text-xs">×</div>
                    </div>
                  </div>
                  <p className="mt-2 text-center text-sm md:text-base">Shell 1 (K): 1 electron</p>
                </DiagramBox>

                <DiagramBox title="Helium (Atomic No. 2)">
                  <div className="flex justify-center items-center h-40">
                    <div className="relative w-28 h-28 md:w-32 md:h-32 border-2 border-gray-400 rounded-full flex justify-center items-center">
                      <span className="font-bold text-xl">He</span>
                      {/* 2 Electrons */}
                      <div className="absolute top-0 transform -translate-y-1/2 translate-x-2 w-4 h-4 bg-blue-500 rounded-full text-white flex items-center justify-center text-xs">×</div>
                      <div className="absolute top-0 transform -translate-y-1/2 -translate-x-2 w-4 h-4 bg-blue-500 rounded-full text-white flex items-center justify-center text-xs">×</div>
                    </div>
                  </div>
                  <p className="mt-2 text-center text-sm md:text-base">Shell 1 (K): 2 electrons (Full/Stable)</p>
                </DiagramBox>

                <DiagramBox title="Lithium (Atomic No. 3)">
                   <div className="flex justify-center items-center h-48 relative">
                    {/* Inner Shell */}
                    <div className="absolute w-16 h-16 md:w-20 md:h-20 border-2 border-gray-300 rounded-full flex justify-center items-center">
                       <span className="font-bold text-lg">Li</span>
                       <div className="absolute top-0 transform -translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
                       <div className="absolute bottom-0 transform translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
                    </div>
                    {/* Outer Shell */}
                    <div className="absolute w-32 h-32 md:w-40 md:h-40 border-2 border-blue-400 rounded-full flex justify-center items-center">
                       <div className="absolute top-0 transform -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">×</div>
                    </div>
                   </div>
                   <p className="mt-2 text-center text-sm md:text-base">Config: 2, 1</p>
                </DiagramBox>

                <DiagramBox title="Carbon (Atomic No. 6)">
                   <div className="flex justify-center items-center h-48 relative">
                    {/* Inner Shell */}
                    <div className="absolute w-16 h-16 md:w-20 md:h-20 border-2 border-gray-300 rounded-full flex justify-center items-center">
                       <span className="font-bold text-lg">C</span>
                       <div className="absolute top-0 transform -translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
                       <div className="absolute bottom-0 transform translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
                    </div>
                    {/* Outer Shell - 4 electrons spread out */}
                    <div className="absolute w-32 h-32 md:w-40 md:h-40 border-2 border-blue-400 rounded-full flex justify-center items-center">
                       <div className="absolute top-0 transform -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">×</div>
                       <div className="absolute right-0 transform translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">×</div>
                       <div className="absolute bottom-0 transform translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">×</div>
                       <div className="absolute left-0 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">×</div>
                    </div>
                   </div>
                   <p className="mt-2 text-center text-sm md:text-base">Config: 2, 4</p>
                </DiagramBox>
             </div>
             
             <MemoryTip>
               💡 <strong>Note:</strong> When drawing, the inner electrons are less important for bonding, but we draw them to show the full atom. For bonding diagrams later, we sometimes only show the outer shell.
             </MemoryTip>
          </SubSection>
        </Section>

        {/* SECTION 7 */}
        <Section id="section7" title="Section 7: Shell Notation">
          <SubSection title="7.1 Writing Electronic Configurations">
            <p className="mb-4">
              Drawing atoms every time takes too long! Chemists use a shorthand method called <strong>Shell Notation</strong> or <strong>Electronic Configuration</strong>.
            </p>
            <p className="mb-4">
              Instead of drawing circles, we just write the number of electrons in each shell, separated by commas.
            </p>
            
            <ExampleBox>
              <strong>Format:</strong> (K shell), (L shell), (M shell)...<br/>
              <strong>Example for Sodium (11 electrons):</strong><br/>
              1st Shell: 2<br/>
              2nd Shell: 8<br/>
              3rd Shell: 1<br/>
              👉 <strong>Written as: 2, 8, 1</strong>
            </ExampleBox>
          </SubSection>

          <SubSection title="7.2 Connecting to the Periodic Table">
            <p className="mb-4">
              You can predict the electronic configuration just by looking at the Periodic Table!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
               <KeyPoint>
                 📅 <strong>Period Number (Row):</strong><br/>
                 Tells you the <strong>Number of Shells</strong>.<br/>
                 <span className="text-sm font-normal">e.g., Row 3 = 3 shells occupied.</span>
               </KeyPoint>
               
               <KeyPoint>
                 🏢 <strong>Group Number (Column):</strong><br/>
                 Tells you the <strong>Number of Valence Electrons</strong>.<br/>
                 <span className="text-sm font-normal">e.g., Group II = 2 valence electrons.</span>
               </KeyPoint>
            </div>
            
            <Analogy>
               It's like an address:<br/>
               • Street Number (Period) = How big the house is (number of floors/shells)<br/>
               • House Number (Group) = How many people live on the top floor (valence electrons)
            </Analogy>
          </SubSection>

          <SubSection title="7.3 Common Examples Table">
            <div className="overflow-x-auto my-5 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[500px]">
                <thead>
                  <tr>
                    <th className="bg-[#764ba2] text-white p-3 md:p-4 text-left font-bold">Element</th>
                    <th className="bg-[#764ba2] text-white p-3 md:p-4 text-left font-bold">Atomic No.</th>
                    <th className="bg-[#764ba2] text-white p-3 md:p-4 text-left font-bold">Shell Notation</th>
                    <th className="bg-[#764ba2] text-white p-3 md:p-4 text-left font-bold">Logic</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Nitrogen (N)</td>
                    <td className="p-3 pl-4">7</td>
                    <td className="p-3 pl-4 text-base md:text-lg text-[#667eea] font-mono">2, 5</td>
                    <td className="p-3 pl-4 text-xs md:text-sm">2 in K, remaining 5 in L</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Neon (Ne)</td>
                    <td className="p-3 pl-4">10</td>
                    <td className="p-3 pl-4 text-base md:text-lg text-[#667eea] font-mono">2, 8</td>
                    <td className="p-3 pl-4 text-xs md:text-sm">Full K, Full L (Stable!)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Magnesium (Mg)</td>
                    <td className="p-3 pl-4">12</td>
                    <td className="p-3 pl-4 text-base md:text-lg text-[#667eea] font-mono">2, 8, 2</td>
                    <td className="p-3 pl-4 text-xs md:text-sm">Full K, Full L, 2 in M</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Chlorine (Cl)</td>
                    <td className="p-3 pl-4">17</td>
                    <td className="p-3 pl-4 text-base md:text-lg text-[#667eea] font-mono">2, 8, 7</td>
                    <td className="p-3 pl-4 text-xs md:text-sm">Full K, Full L, 7 in M</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Potassium (K)</td>
                    <td className="p-3 pl-4">19</td>
                    <td className="p-3 pl-4 text-base md:text-lg text-[#667eea] font-mono">2, 8, 8, 1</td>
                    <td className="p-3 pl-4 text-xs md:text-sm">Full K, L, M*, 1 in N</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <MemoryTip>
              💡 Notice Potassium (19)? Even though M shell holds up to 18 eventually, for the first 20 elements, we stop at 8 and move to the next shell. That's why it is 2, 8, 8, 1 and not 2, 8, 9.
            </MemoryTip>
          </SubSection>
        </Section>

        {/* SECTION 8 */}
        <Section id="section8" title="Section 8: Stability and Noble Gases (The Role Models)">
          <SubSection title="8.1 The Driving Force of Chemistry: Why Bond?">
            <p className="mb-4">
              Before we can understand how bonds form, we must ask: <strong>Why do atoms bother to bond at all?</strong>
            </p>
            <p className="mb-4">
              Most atoms in the universe are not content being alone. They are like people who feel incomplete. 
              The ultimate goal for every atom is to reach a state of <strong>Stability</strong>.
            </p>
            <KeyPoint>
              🚀 <strong>The Golden Rule of Bonding:</strong><br/>
              Atoms form bonds to achieve the same electronic stability as the <strong>Noble Gases</strong>.
            </KeyPoint>
            <Analogy>
              Think of Noble Gases as the "Celebrities" or "Billionaires" of the atomic world. Everyone else (Carbon, Oxygen, Sodium) looks at them and says, "I want to be like that!" They will borrow, steal (transfer), or share electrons just to look like a Noble Gas.
            </Analogy>
          </SubSection>

          <SubSection title="8.2 Who Are the Noble Gases?">
            <p className="mb-4">
              The Noble Gases are the elements found in <strong>Group VIII (or Group 0)</strong> at the far right of the Periodic Table.
              They are special because they are naturally stable.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
               <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                 <strong>Key Members:</strong>
                 <ul className="list-disc ml-5 mt-2">
                   <li>Helium (He) - Atomic No. 2</li>
                   <li>Neon (Ne) - Atomic No. 10</li>
                   <li>Argon (Ar) - Atomic No. 18</li>
                   <li>Krypton (Kr), Xenon (Xe), Radon (Rn)</li>
                 </ul>
               </div>
               <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <strong>Alternative Names:</strong>
                  <ul className="list-disc ml-5 mt-2">
                    <li><strong>Inert Gases:</strong> Because they are chemically unreactive.</li>
                    <li><strong>Rare Gases:</strong> Because they were historically hard to find.</li>
                    <li><strong>Zero Group Elements:</strong> Because they have zero valency (combining power).</li>
                  </ul>
               </div>
            </div>
            <p className="mb-4">
              <strong>Monatomic Nature:</strong> Because they are so self-sufficient, they exist as single atoms. 
              You will find Helium as <strong>He</strong>, never He₂. Oxygen, on the other hand, is unstable alone and forms O₂.
            </p>
          </SubSection>

          <SubSection title="8.3 Two Forms of Stability: Duplet vs. Octet">
            <p className="mb-4">
              Stability isn't random. It follows strict rules based on the electronic configuration. 
              An atom is stable if its <strong>Outermost Shell (Valence Shell)</strong> is completely full.
            </p>

            <SubSubSection title="8.3.1 The Duplet Rule (The 'Helium' Goal)">
               <DefinitionBox>
                 <strong>Duplet Configuration:</strong> Having a maximum of <strong>2 electrons</strong> in the outermost shell.
               </DefinitionBox>
               <p className="mb-2">
                 This applies <strong>only</strong> to the first shell (K shell). Since the K shell is full when it has 2 electrons, small atoms try to achieve this state.
               </p>
               <ul className="list-disc ml-6 mb-4">
                 <li><strong>Target:</strong> To look like Helium (He).</li>
                 <li><strong>Who wants this?</strong> Hydrogen (H), Lithium (Li), Beryllium (Be).</li>
               </ul>
            </SubSubSection>

            <SubSubSection title="8.3.2 The Octet Rule (The 'Neon' Goal)">
               <DefinitionBox>
                 <strong>Octet Configuration:</strong> Having a maximum of <strong>8 electrons</strong> in the outermost shell.
               </DefinitionBox>
               <p className="mb-2">
                 For all shells after the first one (L, M, etc.), stability is reached when there are 8 valence electrons.
               </p>
               <ul className="list-disc ml-6 mb-4">
                 <li><strong>Target:</strong> To look like Neon (Ne) or Argon (Ar).</li>
                 <li><strong>Who wants this?</strong> Almost everyone else (Carbon, Nitrogen, Oxygen, Sodium, Chlorine, etc.).</li>
               </ul>
               <MemoryTip>
                 💡 <strong>Memory Aid:</strong><br/>
                 • <strong>Duplet</strong> = Duo (2) 🎵<br/>
                 • <strong>Octet</strong> = Octopus (8 legs) 🐙
               </MemoryTip>
            </SubSubSection>
          </SubSection>

          <SubSection title="8.4 Comparative Case Study: Carbon vs. Neon">
            <p className="mb-4">
              Let's look at a concrete example of why one element reacts and another doesn't. We will compare <strong>Carbon</strong> (a reactive non-metal) with <strong>Neon</strong> (a stable noble gas).
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
              {/* Carbon Diagram */}
              <DiagramBox title="Carbon (The Unstable One)">
                 <div className="flex flex-col items-center">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 border-2 border-dashed border-red-400 rounded-full flex justify-center items-center mb-4">
                       <span className="font-bold text-xl">C</span>
                       {/* 4 Outer Electrons */}
                       <div className="absolute top-0 transform -translate-y-1/2 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-0 transform translate-y-1/2 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute left-0 transform -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute right-0 transform translate-x-1/2 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">×</div>
                    </div>
                    <div className="text-left w-full px-4 text-sm">
                      <p><strong>Atomic No:</strong> 6</p>
                      <p><strong>Config:</strong> 2, 4</p>
                      <p><strong>Valence Electrons:</strong> 4</p>
                      <p className="text-red-600 font-bold mt-2">Verdict: UNSTABLE ❌</p>
                      <p className="text-xs mt-1">Needs 4 more to reach 8.</p>
                    </div>
                 </div>
              </DiagramBox>

              {/* Neon Diagram */}
              <DiagramBox title="Neon (The Stable Role Model)">
                 <div className="flex flex-col items-center">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 border-4 border-green-500 rounded-full flex justify-center items-center mb-4 bg-green-50">
                       <span className="font-bold text-xl">Ne</span>
                       {/* 8 Outer Electrons */}
                       <div className="absolute top-0 transform -translate-y-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-0 transform translate-y-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute left-0 transform -translate-x-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute right-0 transform translate-x-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       {/* Diagonals */}
                       <div className="absolute top-[15%] right-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute top-[15%] left-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-[15%] right-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-[15%] left-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                    </div>
                    <div className="text-left w-full px-4 text-sm">
                      <p><strong>Atomic No:</strong> 10</p>
                      <p><strong>Config:</strong> 2, 8</p>
                      <p><strong>Valence Electrons:</strong> 8</p>
                      <p className="text-green-600 font-bold mt-2">Verdict: STABLE ✅</p>
                      <p className="text-xs mt-1">Has full Octet.</p>
                    </div>
                 </div>
              </DiagramBox>
            </div>

            <p className="mb-4">
              <strong>The Observation:</strong> Neon has 8 electrons in its outer shell. It is satisfied. Carbon only has 4. It is unsatisfied.
            </p>
            <p className="mb-4">
              <strong>The Solution for Carbon:</strong> Carbon must find other atoms (like Hydrogen) to bond with, so it can share their electrons and pretend to have 8. This is why we see compounds like Methane (CH₄) - Carbon grabs 4 Hydrogens to satisfy its need for an Octet.
            </p>
          </SubSection>

          <SubSection title="8.5 Why are Noble Gases Inert?">
            <DefinitionBox>
               <strong>Inertness:</strong> The lack of ability or desire to react chemically.
            </DefinitionBox>
            <p className="mb-4">
               Imagine you have a cup that is completely full of water. You cannot add more water, and you don't want to pour any out. You are "stable."
            </p>
            <p>
               Noble Gases are like that full cup. Their energy shells are perfectly filled.
            </p>
            <ul className="list-disc ml-8 mt-2 mb-4 space-y-2">
               <li>They do not need to <strong>lose</strong> electrons (ionization energy is too high).</li>
               <li>They do not need to <strong>gain</strong> electrons (electron affinity is zero/positive).</li>
               <li>They do not need to <strong>share</strong> electrons.</li>
            </ul>
            <KeyPoint>
               🧪 <strong>Conclusion:</strong> Stability is the absence of the desire to change. Noble gases don't change because they are already perfect.
            </KeyPoint>
          </SubSection>
        </Section>

        {/* SECTION 9 */}
        <Section id="section9" title="Section 9: Duplet Configuration (The Rule of Two)">
          <SubSection title="9.1 What Exactly is Duplet Configuration?">
            <DefinitionBox>
              <strong>Duplet Configuration:</strong> A state of stability where an atom has exactly <strong>2 electrons</strong> in its outermost shell (K shell).
            </DefinitionBox>
            
            <p className="mb-4">
              While most atoms want 8 electrons (Octet), the smallest atoms in the periodic table are happy with just <strong>2</strong>.
            </p>
            <p className="mb-4">
              <strong>Why only 2?</strong><br/>
              Because the very first shell (the K shell) is small. It can physically hold only 2 electrons. Once it has 2, it is full. A full shell = Stability.
            </p>
            
            <KeyPoint>
              ✌️ <strong>Think:</strong> Duplet = Double = 2.
            </KeyPoint>
          </SubSection>

          <SubSection title="9.2 The Reference Standard: Helium (He)">
            <p className="mb-4">
              Helium is the poster child for Duplet Configuration. It is the only Noble Gas that follows the Duplet rule instead of the Octet rule.
            </p>

            <DiagramBox title="Helium: The Perfect Duplet">
               <div className="flex flex-col items-center">
                  <div className="relative w-32 h-32 md:w-40 md:h-40 border-4 border-green-500 rounded-full flex justify-center items-center mb-4 bg-green-50">
                     <span className="font-bold text-xl">He</span>
                     {/* 2 Electrons Paired */}
                     <div className="absolute top-2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center shadow-sm">e⁻</div>
                     <div className="absolute top-2 left-10 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center shadow-sm">e⁻</div>
                  </div>
                  <div className="text-center px-4 text-sm">
                    <p><strong>Atomic Number:</strong> 2</p>
                    <p><strong>Protons:</strong> 2</p>
                    <p><strong>Electrons:</strong> 2</p>
                    <p className="text-green-600 font-bold mt-2">Result: FULL SHELL (Stable)</p>
                  </div>
               </div>
            </DiagramBox>

            <p className="mb-4">
               Helium has 2 electrons. Its K shell is full. It needs nothing else. That is why Helium balloons don't catch fire—Helium is inert and stable!
            </p>
          </SubSection>

          <SubSection title="9.3 Who Wants to Copy Helium?">
            <p className="mb-4">
              The elements closest to Helium in the periodic table try to copy its structure. They are:
            </p>
            <ul className="list-disc ml-8 mb-4 space-y-2">
               <li><strong>Hydrogen (H):</strong> Has 1 electron. Wants 1 more to reach 2.</li>
               <li><strong>Lithium (Li):</strong> Has 3 electrons (2, 1). Wants to lose 1 to drop back to 2.</li>
               <li><strong>Beryllium (Be):</strong> Has 4 electrons (2, 2). Wants to lose 2 to drop back to 2.</li>
            </ul>
            
            <Analogy>
               Imagine a small table that only fits 2 chairs. <br/>
               • Helium has 2 chairs occupied. Perfect.<br/>
               • Hydrogen has 1 chair. It's lonely. It invites a friend.<br/>
               • Lithium has 3 chairs. It's too crowded for the small table. It kicks one person out to get back to 2.
            </Analogy>
          </SubSection>

          <SubSection title="9.4 Case Study: Hydrogen's Quest for Duplet">
            <p className="mb-4">
               Hydrogen (Atomic No. 1) is unstable because it has only 1 electron. It is "hungry" for one more.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
               <div className="bg-white p-4 rounded border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-red-500 mb-2">Before Bonding (Unstable)</h4>
                  <p>H • (1 electron)</p>
                  <p className="text-sm mt-1 text-gray-600">Needs 1 more to reach 2.</p>
               </div>
               <div className="bg-white p-4 rounded border border-green-200 shadow-sm">
                  <h4 className="font-bold text-green-600 mb-2">After Bonding (Stable H₂)</h4>
                  <p>H : H (Shared Pair)</p>
                  <p className="text-sm mt-1 text-gray-600">Now both hydrogens feel like they have 2 electrons!</p>
               </div>
            </div>
            <p className="mt-4">
               This is why Hydrogen gas exists as <strong>H₂</strong> and not H. Two hydrogen atoms share their electrons so both can claim they have a Duplet (2).
            </p>
          </SubSection>

          <SubSection title="9.5 Case Study: Lithium's Path to Duplet">
             <p className="mb-4">
               Lithium (Atomic No. 3) has the configuration <strong>2, 1</strong>.
             </p>
             <p className="mb-4">
               It has a choice:
               <br/>1. Gain 7 electrons to fill the L shell (reach 8). (Very Hard)
               <br/>2. Lose 1 electron to empty the L shell and fall back to the full K shell (reach 2). (Very Easy)
             </p>
             <KeyPoint>
               ⚡ <strong>Decision:</strong> Lithium chooses to LOSE 1 electron.
             </KeyPoint>
             <Formula>
                Li (2, 1) → Li⁺ (2) + e⁻
             </Formula>
             <p className="mt-2">
               By losing that 1 electron, the Lithium ion (Li⁺) achieves the stable Duplet configuration of Helium.
             </p>
          </SubSection>
        </Section>

        {/* SECTION 10 */}
        <Section id="section10" title="Section 10: Octet Configuration (The Rule of Eight)">
          <SubSection title="10.1 What is the Octet Rule?">
            <DefinitionBox>
              <strong>The Octet Rule:</strong> The tendency of atoms to prefer to have <strong>8 electrons</strong> in their valence (outermost) shell.
            </DefinitionBox>
            
            <p className="mb-4">
              While the tiny atoms (H, He, Li, Be) follow the Duplet rule, almost <strong>everyone else</strong> in the periodic table follows the Octet rule.
            </p>
            <p className="mb-4">
              The number <strong>8</strong> is the "Magic Number" in chemistry. When an atom has 8 electrons in its outer shell (L, M, etc.), it becomes chemically stable and resists change.
            </p>
            <p className="mb-4 text-sm text-gray-600">
               <em>Note: This rule applies most strictly to the "main group" elements (the tall columns) of the Periodic Table, especially in Periods 2 and 3.</em>
            </p>

            <MemoryTip>
              💡 <strong>Memory Tip:</strong> Think of an <strong>OCTOPUS</strong> 🐙.<br/>
              An octopus has <strong>8 legs</strong>.<br/>
              An octet atom has <strong>8 electrons</strong>.
            </MemoryTip>
          </SubSection>

          <SubSection title="10.2 The Role Models: Neon and Argon">
            <p className="mb-4">
              Atoms strive to look like the Noble Gases that have 8 valence electrons. Let's look at the benchmarks.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
              <DiagramBox title="Neon (Atomic No. 10)">
                 <div className="flex flex-col items-center">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 border-4 border-green-500 rounded-full flex justify-center items-center mb-4 bg-green-50">
                       <span className="font-bold text-xl">Ne</span>
                       {/* 8 Outer Electrons */}
                       <div className="absolute top-0 transform -translate-y-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-0 transform translate-y-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute left-0 transform -translate-x-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute right-0 transform translate-x-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       {/* Diagonals */}
                       <div className="absolute top-[15%] right-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute top-[15%] left-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-[15%] right-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-[15%] left-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                    </div>
                    <div className="text-center px-4 text-sm">
                      <p><strong>Config:</strong> 2, 8</p>
                      <p className="text-green-600 font-bold mt-1">Perfect Octet ✅</p>
                    </div>
                 </div>
              </DiagramBox>

              <DiagramBox title="Argon (Atomic No. 18)">
                 <div className="flex flex-col items-center">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 border-4 border-green-500 rounded-full flex justify-center items-center mb-4 bg-green-50">
                       <span className="font-bold text-xl">Ar</span>
                       {/* Simplified inner */}
                       <div className="absolute w-20 h-20 border border-gray-300 rounded-full"></div>
                       {/* 8 Outer Electrons */}
                       <div className="absolute top-0 transform -translate-y-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-0 transform translate-y-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute left-0 transform -translate-x-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute right-0 transform translate-x-1/2 w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute top-[15%] right-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute top-[15%] left-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-[15%] right-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                       <div className="absolute bottom-[15%] left-[15%] w-4 h-4 bg-green-600 rounded-full text-white text-xs flex items-center justify-center">×</div>
                    </div>
                    <div className="text-center px-4 text-sm">
                      <p><strong>Config:</strong> 2, 8, 8</p>
                      <p className="text-green-600 font-bold mt-1">Perfect Octet ✅</p>
                    </div>
                 </div>
              </DiagramBox>
            </div>
          </SubSection>

          <SubSection title="10.3 Strategies to Achieve Octet">
            <p className="mb-4">Atoms that do not have 8 valence electrons are unhappy. They have three strategies to fix this problem, which leads to bonding:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-red-50 p-4 rounded border-l-4 border-red-400">
                <h4 className="font-bold text-red-600 mb-2">1. Losing Electrons</h4>
                <p className="text-sm"><strong>Who:</strong> Metals (Groups I, II, III)</p>
                <p className="text-sm mt-2">If you have 1, 2, or 3 valence electrons, it's easier to throw them away to reveal the full shell underneath.</p>
              </div>
              <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-400">
                <h4 className="font-bold text-blue-600 mb-2">2. Gaining Electrons</h4>
                <p className="text-sm"><strong>Who:</strong> Non-metals (Groups V, VI, VII)</p>
                <p className="text-sm mt-2">If you have 5, 6, or 7, you are so close to 8! It's easier to grab extra electrons from someone else.</p>
              </div>
              <div className="bg-purple-50 p-4 rounded border-l-4 border-purple-400">
                <h4 className="font-bold text-purple-600 mb-2">3. Sharing Electrons</h4>
                <p className="text-sm"><strong>Who:</strong> Non-metals with Non-metals</p>
                <p className="text-sm mt-2">If no one wants to give up electrons, atoms can share pairs of electrons so both can count them towards their octet.</p>
              </div>
            </div>
          </SubSection>

          <SubSection title="10.4 Example: Sodium (The Giver)">
            <p className="mb-4">
              Let's look at <strong>Sodium (Na)</strong>. It is a metal in Group I.
            </p>
            <ExampleBox>
              <strong>Electronic Configuration:</strong> 2, 8, 1
            </ExampleBox>
            <p className="mb-4">
              It has <strong>1 valence electron</strong>. To become stable, it has two bad options and one good option:
              <br/>❌ Gain 7 electrons (Impossible energy-wise)
              <br/>✅ Lose 1 electron (Easy!)
            </p>
            <DiagramBox title="Sodium Achieving Octet">
              <div className="flex flex-wrap justify-center items-center gap-4">
                 <div className="text-center">
                   <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-dashed border-gray-400">Na</div>
                   <p className="text-xs">Atom (2, 8, 1)</p>
                   <p className="text-xs text-red-500">Unstable</p>
                 </div>
                 <div className="text-2xl">→</div>
                 <div className="text-center">
                   <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 border-4 border-blue-500">Na⁺</div>
                   <p className="text-xs">Ion (2, 8)</p>
                   <p className="text-xs text-green-600 font-bold">Stable Octet!</p>
                 </div>
                 <div className="text-2xl">+</div>
                 <div className="text-center">
                   <div className="w-8 h-8 bg-yellow-200 rounded-full flex items-center justify-center mx-auto mb-2">e⁻</div>
                   <p className="text-xs">Electron Lost</p>
                 </div>
              </div>
            </DiagramBox>
          </SubSection>

          <SubSection title="10.5 Example: Chlorine (The Receiver)">
            <p className="mb-4">
              Now look at <strong>Chlorine (Cl)</strong>. It is a non-metal in Group VII.
            </p>
            <ExampleBox>
              <strong>Electronic Configuration:</strong> 2, 8, 7
            </ExampleBox>
            <p className="mb-4">
              It has <strong>7 valence electrons</strong>. It is desperate for just one more to complete the set.
              <br/>✅ Gain 1 electron (Easy!)
            </p>
            <DiagramBox title="Chlorine Achieving Octet">
              <div className="flex flex-wrap justify-center items-center gap-4">
                 <div className="text-center">
                   <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-dashed border-gray-400">Cl</div>
                   <p className="text-xs">Atom (2, 8, 7)</p>
                   <p className="text-xs text-red-500">Unstable</p>
                 </div>
                 <div className="text-2xl">+</div>
                 <div className="text-center">
                   <div className="w-8 h-8 bg-yellow-200 rounded-full flex items-center justify-center mx-auto mb-2">e⁻</div>
                   <p className="text-xs">Electron Gained</p>
                 </div>
                 <div className="text-2xl">→</div>
                 <div className="text-center">
                   <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 border-4 border-blue-500">Cl⁻</div>
                   <p className="text-xs">Ion (2, 8, 8)</p>
                   <p className="text-xs text-green-600 font-bold">Stable Octet!</p>
                 </div>
              </div>
            </DiagramBox>
            <p className="mt-4">
              By becoming a Chloride Ion (Cl⁻), it now has the same electronic configuration as Argon (2, 8, 8).
            </p>
          </SubSection>

          <SubSection title="10.6 Summary: Duplet vs Octet">
             <div className="overflow-x-auto my-5 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[500px]">
                <thead>
                  <tr>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Feature</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Duplet Rule</th>
                    <th className="bg-[#667eea] text-white p-3 md:p-4 text-left font-bold">Octet Rule</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Goal Electrons</td>
                    <td className="p-3 pl-4">2</td>
                    <td className="p-3 pl-4">8</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Target Shell</td>
                    <td className="p-3 pl-4">K Shell (1st Shell)</td>
                    <td className="p-3 pl-4">L, M, N Shells (Outer)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Role Model</td>
                    <td className="p-3 pl-4">Helium (He)</td>
                    <td className="p-3 pl-4">Neon (Ne), Argon (Ar)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 pl-4 font-bold">Typical Atoms</td>
                    <td className="p-3 pl-4">H, Li, Be</td>
                    <td className="p-3 pl-4">C, N, O, F, Na, Mg, Cl...</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </SubSection>

          <SubSection title="10.7 Isoelectronic Species (The Copycats)">
             <DefinitionBox>
               <strong>Isoelectronic:</strong> A term used to describe different atoms or ions that have the <strong>same electronic configuration</strong> (same number of electrons).
             </DefinitionBox>
             <p className="mb-4">
               When atoms form ions to satisfy the Octet Rule, they often end up with the exact same electron arrangement as a Noble Gas and other ions.
             </p>
             <ExampleBox>
               <strong>The "Neon Club" (All have 10 electrons: 2, 8)</strong>
               <ul className="list-disc ml-6 mt-2 space-y-1">
                 <li><strong>Neon (Ne):</strong> The original Noble Gas (10 electrons).</li>
                 <li><strong>Sodium Ion (Na⁺):</strong> 11 protons, but lost 1 electron to become like Neon.</li>
                 <li><strong>Magnesium Ion (Mg²⁺):</strong> 12 protons, but lost 2 electrons to become like Neon.</li>
                 <li><strong>Fluoride Ion (F⁻):</strong> 9 protons, but gained 1 electron to become like Neon.</li>
                 <li><strong>Oxide Ion (O²⁻):</strong> 8 protons, but gained 2 electrons to become like Neon.</li>
               </ul>
             </ExampleBox>
             <p>
               Even though they are different elements (different protons), their electron clouds look exactly the same!
             </p>
          </SubSection>
        </Section>

        {/* SECTION 11 */}
        <Section id="section11" title="Section 11: Types of Chemical Bonds">
          <SubSection title="11.1 The Three Main Routes to Stability">
            <p className="mb-4">
              We have established that atoms want to achieve a stable Octet (or Duplet). But <strong>how</strong> do they get those electrons? Do they steal them? Do they share them?
            </p>
            <p className="mb-4">
              Depending on the type of atoms interacting, there are three distinct "social contracts" atoms can sign to become stable.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
              <div className="bg-white p-5 rounded-lg border-t-4 border-blue-500 shadow-md hover:shadow-lg transition-shadow">
                 <div className="text-4xl mb-3">⚡</div>
                 <h4 className="font-bold text-blue-700 text-lg mb-2">1. Ionic Bond</h4>
                 <p className="text-sm font-semibold text-gray-600 mb-2">(Electrovalent)</p>
                 <p className="text-sm"><strong>The Strategy:</strong> Complete Transfer of Electrons.</p>
                 <p className="text-xs mt-3 text-gray-500 bg-gray-50 p-2 rounded">"I give, you take. We attract."</p>
              </div>

              <div className="bg-white p-5 rounded-lg border-t-4 border-purple-500 shadow-md hover:shadow-lg transition-shadow">
                 <div className="text-4xl mb-3">🤝</div>
                 <h4 className="font-bold text-purple-700 text-lg mb-2">2. Covalent Bond</h4>
                 <p className="text-sm font-semibold text-gray-600 mb-2">(Molecular)</p>
                 <p className="text-sm"><strong>The Strategy:</strong> Mutual Sharing of Electrons.</p>
                 <p className="text-xs mt-3 text-gray-500 bg-gray-50 p-2 rounded">"We share what we have."</p>
              </div>

              <div className="bg-white p-5 rounded-lg border-t-4 border-gray-500 shadow-md hover:shadow-lg transition-shadow">
                 <div className="text-4xl mb-3">⛓️</div>
                 <h4 className="font-bold text-gray-700 text-lg mb-2">3. Metallic Bond</h4>
                 <p className="text-sm font-semibold text-gray-600 mb-2">(Lattice)</p>
                 <p className="text-sm"><strong>The Strategy:</strong> Sea of Delocalized Electrons.</p>
                 <p className="text-xs mt-3 text-gray-500 bg-gray-50 p-2 rounded">"Everyone shares with everyone."</p>
              </div>
            </div>
          </SubSection>

          <SubSection title="11.2 How to Identify the Bond Type (The Cheat Sheet)">
            <p className="mb-4">
              You don't need to guess! You can predict the type of bond just by looking at the elements involved and checking if they are <strong>Metals</strong> or <strong>Non-metals</strong>.
            </p>

            <KeyPoint>
              🕵️‍♂️ <strong>The Identification Test:</strong><br/>
              Look at the Periodic Table. The "Staircase Line" separates Metals (Left) from Non-Metals (Right).
            </KeyPoint>

            <div className="overflow-x-auto my-6 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[600px]">
                <thead>
                  <tr>
                    <th className="bg-[#667eea] text-white p-4 text-left font-bold">Element A</th>
                    <th className="bg-[#667eea] text-white p-4 text-left font-bold">Element B</th>
                    <th className="bg-[#667eea] text-white p-4 text-left font-bold">Bond Type</th>
                    <th className="bg-[#667eea] text-white p-4 text-left font-bold">Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-blue-50 border-b border-[#e9ecef]">
                    <td className="p-4 font-bold text-blue-700">Metal</td>
                    <td className="p-4 font-bold text-red-600">Non-Metal</td>
                    <td className="p-4 font-bold bg-blue-100 rounded text-blue-800 text-center">Ionic</td>
                    <td className="p-4">NaCl, MgO, LiF</td>
                  </tr>
                  <tr className="hover:bg-purple-50 border-b border-[#e9ecef]">
                    <td className="p-4 font-bold text-red-600">Non-Metal</td>
                    <td className="p-4 font-bold text-red-600">Non-Metal</td>
                    <td className="p-4 font-bold bg-purple-100 rounded text-purple-800 text-center">Covalent</td>
                    <td className="p-4">H₂O, CO₂, CH₄</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-4 font-bold text-blue-700">Metal</td>
                    <td className="p-4 font-bold text-blue-700">Metal</td>
                    <td className="p-4 font-bold bg-gray-200 rounded text-gray-800 text-center">Metallic</td>
                    <td className="p-4">Copper wire, Iron bar</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ExampleBox>
              <strong>Practice: Identify the bond in Calcium Fluoride (CaF₂).</strong><br/>
              1. Look at Calcium (Ca): It is in Group II. It is a <strong>Metal</strong>.<br/>
              2. Look at Fluorine (F): It is in Group VII. It is a <strong>Non-Metal</strong>.<br/>
              3. Metal + Non-Metal = <strong>Ionic Bond</strong>.
            </ExampleBox>
          </SubSection>

          <SubSection title="11.3 Overview: Electrovalent (Ionic) Bonding">
             <DefinitionBox>
               <strong>Electrovalent Bond:</strong> A chemical bond formed by the complete transfer of electrons from one atom to another, resulting in electrostatic attraction between oppositely charged ions.
             </DefinitionBox>
             <p className="mb-4">
               Why is it called "Electrovalent"? <br/>
               • <strong>Electro</strong> refers to the electricity/charge generated (Positive and Negative ions).<br/>
               • <strong>Valent</strong> refers to valency (combining power).
             </p>
             <p className="mb-4">
               In this bond, there is a clear "Winner" and a "Loser" of electrons.
             </p>
             <ul className="list-disc ml-6 mb-4 space-y-2">
               <li><strong>Metals</strong> generally have 1, 2, or 3 valence electrons. They want to <strong>LOSE</strong> them.</li>
               <li><strong>Non-Metals</strong> generally have 5, 6, or 7 valence electrons. They want to <strong>GAIN</strong> them.</li>
               <li>It's a perfect match! The metal gives, the non-metal takes.</li>
             </ul>
             <Analogy>
                Think of Ionic Bonding like <strong>giving a gift</strong>. <br/>
                If you give your friend an apple, you don't have it anymore (Loss). Your friend now has it (Gain). You are not holding the apple together; it has been transferred. But the act of giving creates a bond of friendship (Attraction).
             </Analogy>
          </SubSection>

          <SubSection title="11.4 Overview: Covalent Bonding">
             <DefinitionBox>
               <strong>Covalent Bond:</strong> A chemical bond formed by the mutual sharing of one or more pairs of electrons between two atoms.
             </DefinitionBox>
             <p className="mb-4">
               Why is it called "Covalent"? <br/>
               • <strong>Co</strong> means "together" or "jointly" (like Co-operate, Co-worker).<br/>
               • <strong>Valent</strong> refers to valence electrons.<br/>
               They are "co-operating with their valence electrons."
             </p>
             <p className="mb-4">
               In this bond, no one loses or gains completely. They compromise.
             </p>
             <ul className="list-disc ml-6 mb-4 space-y-2">
               <li>Occurs between <strong>two Non-Metals</strong>.</li>
               <li>Since both atoms want to gain electrons (they are both greedy!), neither will give up their electrons.</li>
               <li>The only solution is to share electrons in the space between them.</li>
             </ul>
             <Analogy>
                Think of Covalent Bonding like a <strong>Tug-of-War</strong> where both sides are equally strong.<br/>
                Or think of <strong>holding hands</strong>. You use your hand, your friend uses their hand, and you clasp them together. The "clasp" is the shared pair of electrons that connects you.
             </Analogy>
          </SubSection>

          <SubSection title="11.5 Overview: Metallic Bonding">
             <p className="mb-4">
               We usually study this separately, but it's important to know it exists.
             </p>
             <p className="mb-4">
               In a solid metal block (like Aluminum foil), the atoms pack tightly. They release their outer electrons into a common pool.
             </p>
             <KeyPoint>
                🌊 <strong>The "Sea of Electrons":</strong><br/>
                The metal atoms become positive ions floating in a "sea" of free-moving electrons. This glue holds the metal together and allows it to conduct electricity.
             </KeyPoint>
          </SubSection>
        </Section>

        {/* SECTION 12 */}
        <Section id="section12" title="Section 12: Ionic Bonding (Electrovalent)">
          <SubSection title="12.1 Definition and Basics">
            <DefinitionBox>
              <strong>Ionic Bonding:</strong> A chemical bond formed by the complete <strong>transfer</strong> of valence electrons from a metal atom to a non-metal atom, resulting in the formation of positive and negative ions held together by strong electrostatic forces.
            </DefinitionBox>
            <p className="mb-4">
              This type of bonding is also frequently called <strong>Electrovalent Bonding</strong>. The defining characteristic is the permanent movement of electrons from one atom to another.
            </p>
            <KeyPoint>
              🎁 <strong>The Golden Rule:</strong><br/>
              Ionic Bonding = Transfer of Electrons ("I give, you take").
            </KeyPoint>
          </SubSection>

          <SubSection title="12.2 The Participants: Who Bonds With Whom?">
            <p className="mb-4">Ionic bonding is a partnership between opposites. It almost always occurs between:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
               <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500">
                  <h4 className="font-bold text-blue-700">1. A Metal (The Donor)</h4>
                  <ul className="list-disc ml-5 mt-2 text-sm">
                     <li>Usually from Groups I, II, or III.</li>
                     <li>Has 1, 2, or 3 valence electrons.</li>
                     <li>Wants to <strong>LOSE</strong> electrons to empty its outer shell.</li>
                     <li>Becomes a <strong>Positive Ion (Cation)</strong>.</li>
                  </ul>
               </div>
               <div className="bg-red-50 p-4 rounded border-l-4 border-red-500">
                  <h4 className="font-bold text-red-700">2. A Non-Metal (The Acceptor)</h4>
                  <ul className="list-disc ml-5 mt-2 text-sm">
                     <li>Usually from Groups V, VI, or VII.</li>
                     <li>Has 5, 6, or 7 valence electrons.</li>
                     <li>Wants to <strong>GAIN</strong> electrons to fill its outer shell.</li>
                     <li>Becomes a <strong>Negative Ion (Anion)</strong>.</li>
                  </ul>
               </div>
            </div>
            <Analogy>
               Think of a person with too much cash in their wallet (Metal) meeting a person who is broke and needs exactly that amount of cash (Non-Metal). The rich person gives the money to the poor person. Now they are linked by this transaction.
            </Analogy>
          </SubSection>

          <SubSection title="12.3 The Mechanism: Oxidation and Reduction">
            <p className="mb-4">The process happens in specific steps involving electron loss and gain.</p>
            <SubSubSection title="Step A: Oxidation (Loss)">
               <p>The metal atom loses its valence electrons. In chemistry, <strong>Loss of Electrons is Oxidation</strong>.</p>
               <Formula>Metal atom → Cation (+) + electron(s)</Formula>
            </SubSubSection>
            <SubSubSection title="Step B: Reduction (Gain)">
               <p>The non-metal atom gains those electrons. In chemistry, <strong>Gain of Electrons is Reduction</strong>.</p>
               <Formula>Non-metal atom + electron(s) → Anion (-)</Formula>
            </SubSubSection>
            <MemoryTip>
               💡 <strong>OIL RIG:</strong><br/>
               <strong>O</strong>xidation <strong>I</strong>s <strong>L</strong>oss.<br/>
               <strong>R</strong>eduction <strong>I</strong>s <strong>G</strong>ain.
            </MemoryTip>
          </SubSection>

          <SubSection title="12.4 Detailed Example: Sodium Chloride (NaCl)">
            <p className="mb-4">Let's break down the formation of common table salt.</p>
            
            <div className="space-y-6">
              <div className="bg-white p-4 rounded border border-gray-200">
                 <h4 className="font-bold text-lg mb-2">1. Sodium (Na) - The Metal</h4>
                 <p>Atomic Number: 11. Configuration: <strong>2, 8, 1</strong>.</p>
                 <p>It is unstable. To reach a stable octet, it must lose that 1 outer electron.</p>
                 <Formula>Na (2,8,1) → Na⁺ (2,8) + e⁻</Formula>
                 <p className="text-sm mt-1 text-gray-600">Sodium is now a positive ion (Cation).</p>
              </div>

              <div className="bg-white p-4 rounded border border-gray-200">
                 <h4 className="font-bold text-lg mb-2">2. Chlorine (Cl) - The Non-Metal</h4>
                 <p>Atomic Number: 17. Configuration: <strong>2, 8, 7</strong>.</p>
                 <p>It is unstable. It needs just 1 more electron to complete its octet.</p>
                 <Formula>Cl (2,8,7) + e⁻ → Cl⁻ (2,8,8)</Formula>
                 <p className="text-sm mt-1 text-gray-600">Chlorine is now a negative ion (Anion), called Chloride.</p>
              </div>

              <div className="bg-white p-4 rounded border border-gray-200">
                 <h4 className="font-bold text-lg mb-2">3. Electrostatic Attraction</h4>
                 <p>We now have a positive Sodium ion (Na⁺) and a negative Chloride ion (Cl⁻). Opposite charges attract with great force.</p>
                 <Formula>Na⁺ + Cl⁻ → NaCl</Formula>
              </div>
            </div>

            <DiagramBox title="Dot-and-Cross Diagram: Formation of NaCl">
               <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm md:text-base">
                  <div className="text-center">
                    <div className="mb-2 font-bold">Na Atom</div>
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center relative mx-auto">
                      Na
                      <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <div className="mt-1">2, 8, 1</div>
                  </div>
                  <div className="text-2xl font-bold">+</div>
                  <div className="text-center">
                    <div className="mb-2 font-bold">Cl Atom</div>
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center relative mx-auto">
                      Cl
                      <div className="absolute top-0 w-3 h-3 bg-blue-500 rounded-full"></div> 
                      {/* ... other 6 dots implied for visual simplicity */}
                      <div className="absolute bottom-0 w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div className="absolute left-0 w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div className="absolute right-0 w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <div className="mt-1">2, 8, 7</div>
                  </div>
                  <div className="text-2xl font-bold">→</div>
                  <div className="text-center">
                     <div className="mb-2 font-bold">NaCl</div>
                     <div className="flex gap-2">
                       <div className="p-2 border-2 border-gray-800 rounded">[Na]⁺</div>
                       <div className="p-2 border-2 border-gray-800 rounded">[Cl]⁻</div>
                     </div>
                     <div className="mt-1 text-green-600 font-bold">Stable!</div>
                  </div>
               </div>
            </DiagramBox>
          </SubSection>

          <SubSection title="12.5 Detailed Example: Magnesium Oxide (MgO)">
            <p className="mb-4">Ionic bonding isn't limited to transferring just one electron. Let's look at a "Level 2" transfer.</p>
            <ul className="list-disc ml-8 mb-4 space-y-2">
              <li><strong>Magnesium (Mg):</strong> Group II. Config: 2, 8, 2. Wants to lose <strong>2</strong> electrons.</li>
              <li><strong>Oxygen (O):</strong> Group VI. Config: 2, 6. Wants to gain <strong>2</strong> electrons.</li>
            </ul>
            <p className="mb-4">It is a perfect match!</p>
            <Formula>Mg (2,8,2) → Mg²⁺ (2,8) + 2e⁻</Formula>
            <Formula>O (2,6) + 2e⁻ → O²⁻ (2,8)</Formula>
            <p className="mt-4">
               Because the charges are higher (+2 and -2), the attraction is much stronger than in NaCl. This gives MgO an extremely high melting point.
            </p>
          </SubSection>

          <SubSection title="12.6 Detailed Example: Calcium Chloride (CaCl₂)">
             <p className="mb-4">What happens if the numbers don't match perfectly?</p>
             <ul className="list-disc ml-8 mb-4">
                <li><strong>Calcium (Ca):</strong> Group II. Config: 2, 8, 8, 2. Wants to lose <strong>2</strong> electrons.</li>
                <li><strong>Chlorine (Cl):</strong> Group VII. Config: 2, 8, 7. Wants to gain only <strong>1</strong> electron.</li>
             </ul>
             <p className="mb-4">
               <strong>The Problem:</strong> Calcium throws away 2 electrons, but a single Chlorine atom can only catch 1.
             </p>
             <p className="mb-4">
               <strong>The Solution:</strong> You need <strong>TWO</strong> Chlorine atoms to catch the electrons from one Calcium atom.
             </p>
             <DiagramBox title="Ratio Diagram: CaCl₂">
                <div className="flex flex-col items-center">
                   <div className="flex items-center gap-4">
                      <div className="text-center">
                         <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center border border-red-300">Ca</div>
                         <div className="text-xs mt-1">Gives 2e⁻</div>
                      </div>
                      <div className="text-xl">→</div>
                      <div className="flex flex-col gap-2">
                         <div className="text-center">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center border border-blue-300">Cl</div>
                            <div className="text-[10px]">Takes 1e⁻</div>
                         </div>
                         <div className="text-center">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center border border-blue-300">Cl</div>
                            <div className="text-[10px]">Takes 1e⁻</div>
                         </div>
                      </div>
                   </div>
                   <p className="mt-4 font-bold">Formula: CaCl₂</p>
                </div>
             </DiagramBox>
          </SubSection>

          <SubSection title="12.7 The Nature of the Ionic Bond">
             <p className="mb-4">
                Students often think an ionic bond is a stick connecting two atoms. This is wrong!
             </p>
             <KeyPoint>
                🌐 <strong>The Ionic Lattice:</strong><br/>
                Electrostatic forces act in <strong>all directions</strong>. A positive ion attracts negative ions from the top, bottom, left, right, front, and back. This results in a giant 3D structure called a <strong>Crystal Lattice</strong>.
             </KeyPoint>
             <p>
                There are no distinct "molecules" in ionic compounds. A grain of salt is just one giant grid of alternating Na⁺ and Cl⁻ ions.
             </p>
          </SubSection>
        </Section>

        {/* SECTION 13 */}
        <Section id="section13" title="Section 13: Covalent Bonding (Molecular)">
          <SubSection title="13.1 What is Covalent Bonding?">
             <DefinitionBox>
                <strong>Covalent Bonding:</strong> A chemical bond formed by the mutual <strong>sharing</strong> of one or more pairs of valence electrons between two atoms.
             </DefinitionBox>
             <p className="mb-4">
                Unlike Ionic bonding where electrons are completely transferred, Covalent bonding is a cooperative effort. Atoms that cannot afford to lose electrons (because they need them) agree to share them instead.
             </p>
             <p className="mb-4">
                The shared pair of electrons is often called the <strong>Bonding Pair</strong>. It acts like "glue" holding the two nuclei together because both nuclei are attracted to the same pair of negative electrons.
             </p>
             <KeyPoint>
                🤝 <strong>The Golden Rule:</strong><br/>
                Covalent Bonding = Sharing of Electrons ("We share what we have").
             </KeyPoint>
          </SubSection>

          <SubSection title="13.2 The Participants: Non-Metals Only">
             <p className="mb-4">
                Covalent bonds typically form between elements that are both electron-hungry.
             </p>
             <div className="bg-purple-50 p-4 rounded border-l-4 border-purple-500 mb-4">
                <h4 className="font-bold text-purple-700">Non-Metal + Non-Metal</h4>
                <ul className="list-disc ml-5 mt-2 text-sm">
                   <li>Found on the right side of the Periodic Table (plus Hydrogen).</li>
                   <li>Both atoms have high electronegativity (they want to attract electrons).</li>
                   <li>Since neither wants to give up electrons, the only option is to share.</li>
                </ul>
             </div>
             <Analogy>
                Imagine two people shaking hands. You don't cut off your hand and give it to the other person (that would be transfer/ionic!). Instead, you both extend a hand and clasp them together. The "handshake" is the bond that connects you.
             </Analogy>
          </SubSection>

          <SubSection title="13.3 Types of Covalent Bonds">
             <p className="mb-4">
                Depending on how many electrons are needed to reach stability, atoms might share one, two, or even three pairs of electrons.
             </p>
             
             <SubSubSection title="13.3.1 Single Covalent Bond (-)">
                <p>Formed when two atoms share <strong>1 pair</strong> of electrons (2 electrons total).</p>
                <p>Represented by a single line: <strong>H–H</strong> or <strong>Cl–Cl</strong>.</p>
             </SubSubSection>

             <SubSubSection title="13.3.2 Double Covalent Bond (=)">
                <p>Formed when two atoms share <strong>2 pairs</strong> of electrons (4 electrons total).</p>
                <p>Represented by a double line: <strong>O=O</strong>.</p>
             </SubSubSection>

             <SubSubSection title="13.3.3 Triple Covalent Bond (≡)">
                <p>Formed when two atoms share <strong>3 pairs</strong> of electrons (6 electrons total).</p>
                <p>Represented by a triple line: <strong>N≡N</strong>.</p>
             </SubSubSection>
          </SubSection>

          <SubSection title="13.4 Detailed Example: Hydrogen (H₂)">
             <p className="mb-4">
                Hydrogen (Group I) has 1 electron. It needs 2 to complete its Duplet (like Helium).
             </p>
             <p className="mb-4">
                If two Hydrogen atoms meet, they each contribute 1 electron to the middle.
             </p>
             <DiagramBox title="Hydrogen Molecule (H₂)">
                <div className="flex flex-col items-center">
                   <div className="flex items-center gap-2 text-xl font-bold mb-4">
                      H • + • H &nbsp; → &nbsp; H : H
                   </div>
                   <div className="flex justify-center items-center">
                      {/* Left H */}
                      <div className="w-24 h-24 rounded-full border-2 border-blue-400 flex items-center justify-center relative -mr-4 bg-blue-50/30">
                         <span className="font-bold">H</span>
                      </div>
                      {/* Shared Area */}
                      <div className="flex flex-col gap-1 z-10">
                         <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                         <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      </div>
                      {/* Right H */}
                      <div className="w-24 h-24 rounded-full border-2 border-blue-400 flex items-center justify-center relative -ml-4 bg-blue-50/30">
                         <span className="font-bold">H</span>
                      </div>
                   </div>
                   <p className="mt-4 text-sm">Each H atom now "sees" 2 electrons in its shell.</p>
                </div>
             </DiagramBox>
          </SubSection>

          <SubSection title="13.5 Detailed Example: Chlorine (Cl₂)">
             <p className="mb-4">
                Chlorine (Group VII) has 7 valence electrons. It needs 8 for an Octet.
             </p>
             <p className="mb-4">
                Two Chlorine atoms each contribute 1 electron to the bond, keeping the other 6 for themselves.
             </p>
             <Formula>
                :Cl . + . Cl: &nbsp; → &nbsp; :Cl : Cl:
             </Formula>
             <p className="mt-2 text-sm text-gray-600">
                (Imagine the dots are electrons. The pair in the middle is shared.)
             </p>
          </SubSection>

          <SubSection title="13.6 Detailed Example: Oxygen (O₂) - The Double Bond">
             <p className="mb-4">
                Oxygen (Group VI) has 6 valence electrons. It needs 2 more to reach 8.
             </p>
             <p className="mb-4">
                Sharing just 1 pair isn't enough (that would only get them to 7). So, they share <strong>two pairs</strong>.
             </p>
             <DiagramBox title="Oxygen Molecule (O=O)">
                <div className="flex flex-col items-center">
                   <div className="flex justify-center items-center">
                      <div className="w-24 h-24 rounded-full border-2 border-red-400 flex items-center justify-center relative -mr-6 bg-red-50/30">
                         <span className="font-bold">O</span>
                         {/* Non-bonding pairs */}
                         <div className="absolute top-2 w-2 h-2 bg-red-300 rounded-full"></div>
                         <div className="absolute top-4 right-2 w-2 h-2 bg-red-300 rounded-full"></div>
                         <div className="absolute bottom-2 w-2 h-2 bg-red-300 rounded-full"></div>
                         <div className="absolute bottom-4 right-2 w-2 h-2 bg-red-300 rounded-full"></div>
                      </div>
                      {/* Shared Area - 4 electrons */}
                      <div className="grid grid-cols-2 gap-1 z-10 bg-white p-1 rounded-full border border-gray-200">
                         <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                         <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                         <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                         <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                      </div>
                      <div className="w-24 h-24 rounded-full border-2 border-red-400 flex items-center justify-center relative -ml-6 bg-red-50/30">
                         <span className="font-bold">O</span>
                         {/* Non-bonding pairs */}
                         <div className="absolute top-2 w-2 h-2 bg-red-300 rounded-full"></div>
                         <div className="absolute top-4 left-2 w-2 h-2 bg-red-300 rounded-full"></div>
                         <div className="absolute bottom-2 w-2 h-2 bg-red-300 rounded-full"></div>
                         <div className="absolute bottom-4 left-2 w-2 h-2 bg-red-300 rounded-full"></div>
                      </div>
                   </div>
                   <p className="mt-4 font-bold text-lg">O = O</p>
                </div>
             </DiagramBox>
          </SubSection>

          <SubSection title="13.7 Bonding Pairs vs. Lone Pairs">
             <p className="mb-4">
                In complex molecules, not all electrons are involved in the handshake.
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded border border-green-200">
                   <strong>Bonding Pair:</strong>
                   <p className="text-sm mt-1">The electrons located <em>between</em> two atoms. They provide the &quot;glue.&quot;</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
                   <strong>Lone Pair:</strong>
                   <p className="text-sm mt-1">The pairs of valence electrons that are <em>not shared</em>. They belong to just one atom. They are &quot;lonely&quot; (but actually quite important for shape!).</p>
                </div>
             </div>
             
             <ExampleBox>
                <strong>Example: Water (H₂O)</strong>
                <br/>Oxygen is the central atom.
                <br/>• It shares electrons with 2 Hydrogens (2 Bonding Pairs).
                <br/>• It still has 4 electrons of its own left over (2 Lone Pairs).
                <br/>Result: H–O–H (bent shape).
             </ExampleBox>
             
             <ExampleBox>
                <strong>Example: Ammonia (NH₃)</strong>
                <br/>Nitrogen is the central atom (Group V, 5 valence e⁻).
                <br/>• It shares with 3 Hydrogens (3 Bonding Pairs).
                <br/>• It has 2 electrons left over (1 Lone Pair).
             </ExampleBox>
             
             <ExampleBox>
                <strong>Example: Methane (CH₄)</strong>
                <br/>Carbon is the central atom (Group IV, 4 valence e⁻).
                <br/>• It shares with 4 Hydrogens (4 Bonding Pairs).
                <br/>• It has 0 electrons left over (0 Lone Pairs).
             </ExampleBox>
          </SubSection>
        </Section>

        {/* SECTION 14 */}
        <Section id="section14" title="Section 14: Metallic Bonding (The Sea of Electrons)">
          <SubSection title="14.1 Definition and Basics">
             <DefinitionBox>
                <strong>Metallic Bonding:</strong> The strong electrostatic force of attraction between a lattice of positive metal ions (cations) and a &quot;sea&quot; of delocalized electrons.
             </DefinitionBox>
             <p className="mb-4">
                We've seen atoms transfer electrons (Ionic) and share electrons (Covalent). But what happens in a solid block of pure metal, like Copper or Iron?
             </p>
             <p className="mb-4">
                In metals, atoms are packed tightly together. They are all &quot;givers&quot; (Metals want to lose electrons). Since there is no &quot;taker&quot; nearby, they all release their outer valence electrons into a shared pool.
             </p>
             <KeyPoint>
                🌊 <strong>The Concept:</strong><br/>
                Think of positive islands floating in a sea of negative electrons.
             </KeyPoint>
          </SubSection>

          <SubSection title="14.2 The Participants: Metal Atoms Only">
             <p className="mb-4">
                Metallic bonding occurs within:
             </p>
             <ul className="list-disc ml-6 mb-4 space-y-2">
                <li><strong>Pure Metals:</strong> E.g., a copper wire, an iron nail, aluminum foil.</li>
                <li><strong>Alloys:</strong> Mixtures of metals, e.g., Brass (Copper + Zinc), Steel (Iron + Carbon).</li>
             </ul>
             <p className="mb-4">
                It does <strong>not</strong> involve non-metals (except as small additives in alloys).
             </p>
          </SubSection>

          <SubSection title="14.3 The Mechanism: Delocalization">
             <p className="mb-4">
                Here is step-by-step what happens inside a metal:
             </p>
             <div className="space-y-4">
                <div className="bg-white p-4 rounded border border-gray-200 shadow-sm">
                   <h4 className="font-bold text-gray-700">1. Electron Release</h4>
                   <p className="text-sm">Every metal atom releases its valence electrons. For example, every Magnesium atom releases 2 electrons.</p>
                </div>
                <div className="bg-white p-4 rounded border border-gray-200 shadow-sm">
                   <h4 className="font-bold text-gray-700">2. Formation of Cations</h4>
                   <p className="text-sm">By losing electrons, the atoms become <strong>Positive Ions (Cations)</strong>. They arrange themselves in a neat, regular pattern (Lattice).</p>
                </div>
                <div className="bg-white p-4 rounded border border-gray-200 shadow-sm">
                   <h4 className="font-bold text-gray-700">3. The Electron Sea</h4>
                   <p className="text-sm">The released electrons don't leave the metal. They stay inside but are no longer attached to any specific atom. They are <strong>Delocalized</strong> (free to move anywhere).</p>
                </div>
                <div className="bg-white p-4 rounded border border-gray-200 shadow-sm">
                   <h4 className="font-bold text-gray-700">4. The Glue</h4>
                   <p className="text-sm">The negative electrons attract the positive ions, holding the whole structure together tightly.</p>
                </div>
             </div>
             
             <DiagramBox title="Metallic Lattice Structure">
                <div className="relative w-64 h-40 mx-auto bg-blue-50/50 rounded-lg p-4 overflow-hidden border border-blue-100">
                   {/* Background Sea */}
                   <div className="absolute inset-0 opacity-20 bg-blue-400"></div>
                   
                   {/* Positive Ions */}
                   <div className="grid grid-cols-4 gap-4 relative z-10">
                      {[...Array(8)].map((_, i) => (
                         <div key={i} className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center border-2 border-gray-500 shadow-md">
                            <span className="font-bold text-gray-700 text-sm">+</span>
                         </div>
                      ))}
                   </div>

                   {/* Delocalized Electrons (Random dots) */}
                   <div className="absolute top-2 left-8 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                   <div className="absolute top-10 left-20 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                   <div className="absolute bottom-4 right-10 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                   <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                   <div className="absolute bottom-8 left-4 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                   <div className="absolute top-4 right-4 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                </div>
                <p className="text-sm mt-2 text-gray-600">Positive ions fixed in place + Free moving electrons everywhere.</p>
             </DiagramBox>
          </SubSection>

          <SubSection title="14.4 Explaining Metal Properties">
             <p className="mb-4">
                The &quot;Sea of Electrons&quot; model perfectly explains why metals behave the way they do.
             </p>

             <SubSubSection title="A. Electrical Conductivity">
                <p><strong>Observation:</strong> Metals conduct electricity well (e.g., Copper wires).</p>
                <p><strong>Reason:</strong> Electricity is the flow of charge. Because the <strong>delocalized electrons</strong> are free to move, they can carry electrical current from one end of the metal to the other.</p>
             </SubSubSection>

             <SubSubSection title="B. Malleability and Ductility">
                <p><strong>Definitions:</strong></p>
                <ul className="list-disc ml-6 mb-2 text-sm">
                   <li><strong>Malleable:</strong> Can be hammered into sheets (e.g., Gold leaf).</li>
                   <li><strong>Ductile:</strong> Can be drawn into wires (e.g., Copper wiring).</li>
                </ul>
                <p><strong>Reason:</strong> When you hit a metal, the layers of positive ions <strong>slide</strong> over each other. They don't shatter because the &quot;sea of electrons&quot; moves with them, maintaining the bond at all times.</p>
                <Analogy>
                   Imagine ball bearings floating in thick oil. You can push the balls around (slide layers), but the oil (electrons) keeps them all connected.
                </Analogy>
             </SubSubSection>

             <SubSubSection title="C. High Melting Points">
                <p><strong>Observation:</strong> Most metals are solid at room temperature (except Mercury).</p>
                <p><strong>Reason:</strong> The electrostatic attraction between the positive cations and the negative electron sea is extremely strong. It takes a lot of heat energy to break this lattice.</p>
             </SubSubSection>
          </SubSection>

          <SubSection title="14.5 Alloys: Improving Metals">
             <DefinitionBox>
                <strong>Alloy:</strong> A mixture of a metal with other elements (usually other metals or carbon).
             </DefinitionBox>
             <p className="mb-4">
                Pure metals are often too soft for construction. We make them harder by mixing them.
             </p>
             <p className="mb-4">
                <strong>Why are alloys harder?</strong><br/>
                In a pure metal, all atoms are the same size, so layers slide easily. In an alloy, we introduce atoms of <strong>different sizes</strong>. These different-sized atoms disrupt the regular arrangement of the layers, making it difficult for them to slide over each other.
             </p>
             <ExampleBox>
                <strong>Common Alloys:</strong><br/>
                • <strong>Steel:</strong> Iron + Carbon (Harder than pure Iron)<br/>
                • <strong>Brass:</strong> Copper + Zinc (Harder, looks like gold)<br/>
                • <strong>Bronze:</strong> Copper + Tin (Hard, used for statues)
             </ExampleBox>
          </SubSection>
        </Section>

        {/* SECTION 15 */}
        <Section id="section15" title="Section 15: Intermolecular Forces">
          <SubSection title="15.1 Intramolecular vs. Intermolecular Forces">
            <DefinitionBox>
              <strong>Intermolecular Forces (IMFs):</strong> Weak forces of attraction that exist <strong>between</strong> independent molecules.
            </DefinitionBox>
            <p className="mb-4">It is crucial to distinguish between the two types of forces in chemistry:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
               <div className="bg-red-50 p-4 rounded border border-red-200">
                  <h4 className="font-bold text-red-700 text-lg mb-2">Intramolecular Forces</h4>
                  <p className="text-sm">Forces <strong>INSIDE</strong> the molecule.</p>
                  <ul className="list-disc ml-5 mt-2 text-sm">
                     <li>These are the actual bonds: Ionic, Covalent, Metallic.</li>
                     <li>Extremely strong.</li>
                     <li>They determine chemical properties (reactions).</li>
                  </ul>
               </div>
               <div className="bg-blue-50 p-4 rounded border border-blue-200">
                  <h4 className="font-bold text-blue-700 text-lg mb-2">Intermolecular Forces</h4>
                  <p className="text-sm">Forces <strong>BETWEEN</strong> molecules.</p>
                  <ul className="list-disc ml-5 mt-2 text-sm">
                     <li>Much weaker than chemical bonds.</li>
                     <li>They determine physical properties (boiling point, melting point, state of matter).</li>
                  </ul>
               </div>
            </div>
            
            <Analogy>
               <strong>Marriage vs. Handshake:</strong><br/>
               • <strong>Intramolecular (Bond):</strong> Like a marriage. It's a strong, long-term commitment between two individuals (atoms). Breaking it is difficult (divorce/reaction).<br/>
               • <strong>Intermolecular (IMF):</strong> Like a handshake between neighbors. It's a connection, but it's weak and easy to let go. You can walk away (boil/evaporate) without destroying yourself.
            </Analogy>
          </SubSection>

          <SubSection title="15.2 Type 1: Van der Waals Forces">
             <p className="text-sm text-gray-500 mb-2">Also known as London Dispersion Forces.</p>
             <p className="mb-4">
               These are the weakest type of intermolecular force. They exist between <strong>ALL</strong> molecules, even non-polar ones and noble gases.
             </p>
             <p className="mb-4">
               <strong>How they work:</strong> Electrons are constantly moving. For a brief split-second, they might pile up on one side of an atom. This creates a temporary "dipole" (a positive side and a negative side). This temporary dipole induces a similar dipole in a neighboring atom, causing a weak attraction.
             </p>
             <KeyPoint>
               📏 <strong>Size Matters:</strong><br/>
               The bigger the molecule (more electrons), the stronger the Van der Waals forces.<br/>
               <em>Example: Iodine (Solid) has stronger forces than Fluorine (Gas) because Iodine is much larger.</em>
             </KeyPoint>
          </SubSection>

          <SubSection title="15.3 Type 2: Dipole-Dipole Interactions">
             <p className="mb-4">
               These occur between <strong>Polar Molecules</strong> (molecules that have a permanent positive end and a permanent negative end, like HCl).
             </p>
             <p className="mb-4">
               The positive end of one molecule is attracted to the negative end of its neighbor. It is like a permanent magnet attraction.
             </p>
             <ExampleBox>
               <strong>Example: HCl Molecules</strong><br/>
               H is partially positive (δ+). Cl is partially negative (δ-).<br/>
               H(δ+)—Cl(δ-)......H(δ+)—Cl(δ-)<br/>
               The dotted line represents the attraction. It is stronger than Van der Waals forces.
             </ExampleBox>
          </SubSection>

          <SubSection title="15.4 Type 3: Hydrogen Bonding (The Special Case)">
             <DefinitionBox>
               <strong>Hydrogen Bonding:</strong> An unusually strong type of permanent dipole-dipole attraction that occurs when Hydrogen is bonded directly to Nitrogen, Oxygen, or Fluorine (NOF).
             </DefinitionBox>
             <p className="mb-4">
               This is the strongest of the intermolecular forces (though still much weaker than a covalent bond).
             </p>
             <p className="mb-4">
               Because N, O, and F are very electronegative, they pull electrons strongly away from Hydrogen, leaving the Hydrogen almost like a naked proton. This proton attracts the lone pairs of electrons on neighboring N, O, or F atoms powerfully.
             </p>
             <MemoryTip>
               💡 Remember <strong>"H-NOF"</strong> (Hydrogen bonded to N, O, or F) or "Hydrogen just wants to have <strong>FON</strong>".
             </MemoryTip>
             
             <SubSubSection title="Why is Water (H₂O) Weird?">
               <p>Water has very strong hydrogen bonds. This explains why:</p>
               <ul className="list-disc ml-6 mt-2 mb-2 text-sm">
                 <li><strong>High Boiling Point:</strong> It is liquid at room temperature while similar sized molecules (like H₂S) are gases. It takes a lot of energy to break the "sticky" hydrogen bonds.</li>
                 <li><strong>Surface Tension:</strong> Water bugs can walk on water because the molecules hold tight to each other.</li>
                 <li><strong>Ice Floats:</strong> Hydrogen bonds force water molecules into an open hexagonal cage when frozen, making ice <em>less dense</em> than liquid water.</li>
               </ul>
             </SubSubSection>
          </SubSection>

          <SubSection title="15.5 Summary of Strength">
             <div className="flex flex-col md:flex-row justify-between items-center bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="text-center p-4">
                   <div className="text-3xl mb-2">🥉</div>
                   <div className="font-bold text-gray-600">Van der Waals</div>
                   <div className="text-xs text-gray-500">Weakest</div>
                </div>
                <div className="text-2xl text-gray-400 font-bold">&lt;</div>
                <div className="text-center p-4">
                   <div className="text-3xl mb-2">🥈</div>
                   <div className="font-bold text-blue-600">Dipole-Dipole</div>
                   <div className="text-xs text-gray-500">Medium</div>
                </div>
                <div className="text-2xl text-gray-400 font-bold">&lt;</div>
                <div className="text-center p-4">
                   <div className="text-3xl mb-2">🥇</div>
                   <div className="font-bold text-purple-600">Hydrogen Bond</div>
                   <div className="text-xs text-gray-500">Strongest IMF</div>
                </div>
                <div className="text-4xl text-gray-800 font-bold mx-4">&lt;&lt;&lt;</div>
                <div className="text-center p-4 border-2 border-red-500 rounded bg-red-50">
                   <div className="text-3xl mb-2">🔗</div>
                   <div className="font-bold text-red-700">Covalent Bond</div>
                   <div className="text-xs text-red-500">Actual Chemical Bond (100x stronger)</div>
                </div>
             </div>
          </SubSection>
        </Section>

        {/* SECTION 16 */}
        <Section id="section16" title="Section 16: Structures and Properties">
          <SubSection title="16.1 Structure vs. Bonding">
            <p className="mb-4">
              It is critical to distinguish between <strong>Bonding</strong> (the glue) and <strong>Structure</strong> (the building).
            </p>
            <ul className="list-disc ml-6 mb-4">
              <li><strong>Bonding:</strong> What holds atoms together (Ionic, Covalent, Metallic).</li>
              <li><strong>Structure:</strong> How atoms are arranged in 3D space (Lattice vs. Molecular).</li>
            </ul>
            <KeyPoint>
              🏗️ <strong>Rule:</strong> The physical properties of a substance (melting point, conductivity, solubility) depend on its <strong>Structure</strong>.
            </KeyPoint>
          </SubSection>

          <SubSection title="16.2 Structure Type 1: Giant Ionic Lattices">
            <DefinitionBox>
              <strong>Giant Ionic Lattice:</strong> A regular, repeating 3D arrangement of alternating positive and negative ions.
            </DefinitionBox>
            <p className="mb-4">Examples: Sodium Chloride (NaCl), Magnesium Oxide (MgO).</p>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded border border-gray-200">
                <h4 className="font-bold text-blue-700 mb-1">Property 1: High Melting & Boiling Points</h4>
                <p><strong>Why:</strong> There are millions of strong electrostatic forces between oppositely charged ions. It takes a huge amount of heat energy to break all these bonds.</p>
              </div>
              
              <div className="bg-white p-4 rounded border border-gray-200">
                <h4 className="font-bold text-blue-700 mb-1">Property 2: Electrical Conductivity</h4>
                <ul className="list-disc ml-5 text-sm">
                  <li><strong>Solid State:</strong> Does NOT conduct. Ions are fixed in place and cannot move.</li>
                  <li><strong>Molten (Liquid) or Aqueous (Dissolved):</strong> DOES conduct. The lattice breaks down, and ions are free to move and carry charge.</li>
                </ul>
              </div>

              <div className="bg-white p-4 rounded border border-gray-200">
                <h4 className="font-bold text-blue-700 mb-1">Property 3: Solubility</h4>
                <p><strong>Why:</strong> Usually soluble in water. Water molecules are polar and can pull the ions apart from the lattice.</p>
              </div>
            </div>
          </SubSection>

          <SubSection title="16.3 Structure Type 2: Simple Molecular Structures">
            <DefinitionBox>
              <strong>Simple Molecular Structure:</strong> Contains isolated molecules containing a fixed number of atoms joined by strong covalent bonds.
            </DefinitionBox>
            <p className="mb-4">Examples: Water (H₂O), Carbon Dioxide (CO₂), Iodine (I₂).</p>
            
            <KeyPoint>
              ⚠️ <strong>Critical Concept:</strong><br/>
              When you boil water, you are breaking the weak <strong>Intermolecular Forces</strong> between molecules, NOT the strong covalent bonds inside the molecule. You get steam (H₂O), not Hydrogen and Oxygen atoms.
            </KeyPoint>

            <div className="space-y-4 mt-4">
              <div className="bg-white p-4 rounded border border-gray-200">
                <h4 className="font-bold text-purple-700 mb-1">Property 1: Low Melting & Boiling Points</h4>
                <p><strong>Why:</strong> The forces <em>between</em> molecules (Van der Waals) are weak. Very little energy is needed to separate the molecules.</p>
              </div>
              
              <div className="bg-white p-4 rounded border border-gray-200">
                <h4 className="font-bold text-purple-700 mb-1">Property 2: Electrical Conductivity</h4>
                <p><strong>Why:</strong> They are insulators. They have no overall charge and no free electrons to carry current.</p>
              </div>
            </div>
          </SubSection>

          <SubSection title="16.4 Structure Type 3: Giant Covalent Structures">
            <DefinitionBox>
              <strong>Giant Covalent Structure (Macromolecule):</strong> A huge 3D network of atoms joined by strong covalent bonds. There are no individual molecules.
            </DefinitionBox>
            <p className="mb-4">Examples: Diamond (C), Graphite (C), Silicon Dioxide (SiO₂).</p>

            <SubSubSection title="A. Diamond (The Hardest Natural Substance)">
               <ul className="list-disc ml-6 mb-2">
                 <li><strong>Structure:</strong> Each Carbon atom is covalently bonded to <strong>4</strong> other Carbon atoms in a rigid tetrahedral arrangement.</li>
               </ul>
               <DiagramBox title="Diamond Structure">
                  <div className="flex flex-col items-center">
                     <div className="text-4xl mb-2">💎</div>
                     <p className="text-sm font-bold">Tetrahedral Network</p>
                     <p className="text-xs text-gray-500">All bonds are strong covalent bonds.</p>
                  </div>
               </DiagramBox>
               <div className="bg-gray-50 p-4 rounded border border-gray-200 text-sm">
                 <p><strong>High Melting Point:</strong> Thousands of strong covalent bonds must be broken.</p>
                 <p><strong>Hardness:</strong> The rigid structure makes it extremely hard (used in drill bits).</p>
                 <p><strong>Conductivity:</strong> Does NOT conduct electricity (no free electrons).</p>
               </div>
            </SubSubSection>

            <SubSubSection title="B. Graphite (The Slippery Conductor)">
               <DefinitionBox>
                 <strong>Allotropes:</strong> Different forms of the same element in the same physical state. Diamond and Graphite are allotropes of Carbon.
               </DefinitionBox>
               <ul className="list-disc ml-6 mb-2">
                 <li><strong>Structure:</strong> Each Carbon atom is bonded to only <strong>3</strong> other Carbon atoms. They form flat sheets of hexagonal rings.</li>
               </ul>
               <DiagramBox title="Graphite Structure">
                  <div className="flex flex-col items-center">
                     <div className="flex flex-col gap-2">
                        <div className="w-32 h-2 bg-gray-400 rounded"></div>
                        <div className="w-32 h-8 border-l-2 border-r-2 border-dashed border-gray-300 mx-auto"></div>
                        <div className="w-32 h-2 bg-gray-400 rounded"></div>
                        <div className="w-32 h-8 border-l-2 border-r-2 border-dashed border-gray-300 mx-auto"></div>
                        <div className="w-32 h-2 bg-gray-400 rounded"></div>
                     </div>
                     <p className="text-sm font-bold mt-2">Layered Structure</p>
                  </div>
               </DiagramBox>
               <div className="bg-gray-50 p-4 rounded border border-gray-200 text-sm">
                 <p><strong>Electrical Conductivity:</strong> Carbon has 4 valence electrons but uses only 3 for bonding. The 4th electron becomes <strong>delocalized</strong> and moves between layers, carrying current.</p>
                 <p><strong>Soft & Slippery:</strong> The forces <em>between</em> the layers are weak Van der Waals forces. Layers can slide over each other (used in pencils and lubricants).</p>
               </div>
            </SubSubSection>

            <SubSubSection title="C. Silicon Dioxide (SiO₂)">
               <p>Also known as silica or sand.</p>
               <ul className="list-disc ml-6 mb-2">
                 <li>Structure is very similar to Diamond.</li>
                 <li>Hard, high melting point, non-conductor.</li>
                 <li>Used to make glass and sandpaper.</li>
               </ul>
            </SubSubSection>
          </SubSection>

          <SubSection title="16.5 Summary Comparison Table">
            <div className="overflow-x-auto my-5 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[700px]">
                <thead>
                  <tr>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Property</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Ionic Lattice</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Simple Molecular</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Giant Covalent</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Metallic</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 font-bold">Particles</td>
                    <td className="p-3">Ions (+/-)</td>
                    <td className="p-3">Molecules</td>
                    <td className="p-3">Atoms</td>
                    <td className="p-3">Positive Ions + Electrons</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 font-bold">Melting Point</td>
                    <td className="p-3">High</td>
                    <td className="p-3">Low</td>
                    <td className="p-3">Very High</td>
                    <td className="p-3">High (mostly)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 font-bold">Conductivity (Solid)</td>
                    <td className="p-3 text-red-500">No</td>
                    <td className="p-3 text-red-500">No</td>
                    <td className="p-3 text-red-500">No (except Graphite)</td>
                    <td className="p-3 text-green-600">Yes</td>
                  </tr>
                  <tr className="hover:bg-gray-50 border-b border-[#e9ecef]">
                    <td className="p-3 font-bold">Conductivity (Liquid)</td>
                    <td className="p-3 text-green-600">Yes</td>
                    <td className="p-3 text-red-500">No</td>
                    <td className="p-3 text-red-500">No</td>
                    <td className="p-3 text-green-600">Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </SubSection>
        </Section>

        {/* SECTION 17 */}
        <Section id="section17" title="Section 17: Coordinate Bonding (Dative Covalent Bonding)">
          <SubSection title="17.1 What is Coordinate Bonding?">
            <DefinitionBox>
              <strong>Coordinate Bonding:</strong> A type of covalent bond where the shared pair of electrons comes from <strong>only one</strong> of the bonding atoms.
            </DefinitionBox>
            <p className="mb-4">
              In a "normal" covalent bond, each atom contributes one electron to the shared pair (1 + 1 = 2).
              In a coordinate bond, one atom is generous and provides both electrons (2 + 0 = 2).
            </p>
            <p className="mb-4">
              This is also called <strong>Dative Covalent Bonding</strong>.
            </p>
            <KeyPoint>
              ⚠️ <strong>Important:</strong> Once a coordinate bond is formed, it is identical to a normal covalent bond. You cannot tell them apart by looking at properties like length or strength.
            </KeyPoint>
          </SubSection>

          <SubSection title="17.2 The Requirements for Dative Bonding">
            <p className="mb-4">For a coordinate bond to happen, you need a specific matchup between two participants:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
               <div className="bg-green-50 p-5 rounded border border-green-300 shadow-sm">
                  <div className="text-3xl mb-2">🎁</div>
                  <h4 className="font-bold text-green-800 text-lg mb-2">1. The Donor</h4>
                  <p className="text-sm">An atom that has a <strong>Lone Pair</strong> of electrons.</p>
                  <p className="text-xs mt-2 text-gray-600">Example: Ammonia (N has a lone pair), Water (O has lone pairs).</p>
               </div>
               <div className="bg-red-50 p-5 rounded border border-red-300 shadow-sm">
                  <div className="text-3xl mb-2">📥</div>
                  <h4 className="font-bold text-red-800 text-lg mb-2">2. The Acceptor</h4>
                  <p className="text-sm">An atom or ion that is <strong>Electron Deficient</strong> (needs 2 electrons to fill a shell).</p>
                  <p className="text-xs mt-2 text-gray-600">Example: Hydrogen Ion (H+), Boron Trifluoride (BF3).</p>
               </div>
            </div>
            
            <Analogy>
               <strong>Paying for Dinner:</strong><br/>
               • <strong>Normal Covalent:</strong> Going "Dutch". You pay $10, I pay $10. We share the meal.<br/>
               • <strong>Coordinate Bonding:</strong> I have $20 (Lone Pair). You have $0 (Electron Deficient). I pay for both of us. We still share the meal exactly the same way.
            </Analogy>
          </SubSection>

          <SubSection title="17.3 How We Draw It (The Arrow)">
             <p className="mb-4">
                In diagrams, a coordinate bond is often represented by an <strong>arrow (→)</strong> pointing from the Donor to the Acceptor.
             </p>
             <p className="mb-4 font-mono bg-gray-100 p-2 rounded inline-block">
                A → B
             </p>
             <p className="text-sm text-gray-600">
                This means "Atom A is donating electrons to Atom B".
             </p>
          </SubSection>

          <SubSection title="17.4 Case Study 1: The Ammonium Ion (NH₄⁺)">
             <p className="mb-4">
                This is the classic example. It forms when Ammonia gas (NH₃) reacts with an acid containing Hydrogen ions (H⁺).
             </p>
             <div className="space-y-4">
                <div className="bg-white p-4 rounded border border-gray-200">
                   <strong>Step 1: Ammonia (NH₃)</strong>
                   <p className="text-sm mt-1">Nitrogen is in Group V. It shares 3 electrons with 3 Hydrogens. It has <strong>1 Lone Pair</strong> left over.</p>
                </div>
                <div className="bg-white p-4 rounded border border-gray-200">
                   <strong>Step 2: Hydrogen Ion (H⁺)</strong>
                   <p className="text-sm mt-1">A Hydrogen atom has 1 electron. H⁺ has lost that electron. It has <strong>0 electrons</strong>. It needs 2 to fill its first shell (Duplet).</p>
                </div>
                <div className="bg-white p-4 rounded border border-gray-200">
                   <strong>Step 3: The Bond</strong>
                   <p className="text-sm mt-1">The Nitrogen uses its lone pair to bond with the H⁺. The H⁺ is now happy (it feels like it has 2 electrons). The whole molecule acquires a +1 charge.</p>
                </div>
             </div>

             <DiagramBox title="Formation of Ammonium Ion">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                   <div className="text-center">
                      <div className="text-2xl font-bold mb-2">H : N : H</div>
                      <div className="text-xl relative -top-3">..</div>
                      <div className="text-xl relative -top-6">H</div>
                      <p className="text-xs text-gray-500 mt-[-15px]">(Lone Pair on top)</p>
                   </div>
                   <div className="text-2xl font-bold">+</div>
                   <div className="text-center">
                      <div className="w-8 h-8 border-2 border-red-500 rounded-full flex items-center justify-center text-red-600 font-bold">H⁺</div>
                      <p className="text-xs text-red-500 mt-1">Empty Shell</p>
                   </div>
                   <div className="text-2xl font-bold">→</div>
                   <div className="text-center p-4 border-2 border-blue-500 rounded-lg relative">
                      <div className="text-2xl font-bold mb-2">H : N : H</div>
                      <div className="text-xl relative -top-3">:&nbsp;</div>
                      <div className="text-xl relative -top-8 left-1">H</div>
                      <div className="text-xl relative -top-[60px] left-0">H</div>
                      <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">+</div>
                   </div>
                </div>
                <p className="mt-4 text-sm font-semibold">Note: In the final ion, all 4 N-H bonds are identical.</p>
             </DiagramBox>
          </SubSection>

          <SubSection title="17.5 Case Study 2: The Hydroxonium Ion (H₃O⁺)">
             <p className="mb-4">
                This is what happens when acid dissolves in water. An acid releases H⁺, but H⁺ is too unstable to exist alone. It attaches to a water molecule.
             </p>
             <Formula>H₂O (l) + H⁺ (aq) → H₃O⁺ (aq)</Formula>
             <ul className="list-disc ml-6 mt-4">
                <li><strong>Water (H₂O):</strong> Oxygen (Group VI) bonds with 2 Hydrogens. It has <strong>2 Lone Pairs</strong>.</li>
                <li><strong>Coordinate Bond:</strong> Oxygen uses one of its lone pairs to catch the passing H⁺.</li>
             </ul>
          </SubSection>

          <SubSection title="17.6 Case Study 3: Carbon Monoxide (CO)">
             <p className="mb-4">
                Carbon Monoxide is strange. Carbon usually forms 4 bonds, Oxygen forms 2. How do they bond together?
             </p>
             <p className="mb-4">
                They form a <strong>Triple Bond</strong>, but it's unique:
             </p>
             <ol className="list-decimal ml-6 mb-4 space-y-2">
                <li><strong>Bond 1 & 2 (Normal):</strong> Carbon shares 2 electrons, Oxygen shares 2 electrons. (Double bond).</li>
                <li><strong>Problem:</strong> Oxygen now has 8 electrons (stable), but Carbon only has 6 electrons (unstable).</li>
                <li><strong>Bond 3 (Coordinate):</strong> Oxygen is generous. It donates a lone pair to form the third bond with Carbon.</li>
             </ol>
             <DiagramBox title="Carbon Monoxide Structure">
                <div className="flex flex-col items-center">
                   <div className="text-3xl font-bold tracking-widest mb-2">C ≡ O</div>
                   <p className="text-sm">Written as: C <span className="text-red-500">←</span> O</p>
                   <p className="text-xs text-gray-500 mt-2">The arrow points from Oxygen (Donor) to Carbon (Acceptor).</p>
                </div>
             </DiagramBox>
          </SubSection>
        </Section>

        {/* SECTION 18 */}
        <Section id="section18" title="Section 18: Shapes of Molecules (VSEPR Theory)">
          <SubSection title="18.1 Introduction: Molecules are 3D Objects">
            <p className="mb-4">
              So far, we have been drawing molecules on flat paper (2D). We draw water like H-O-H in a straight line.
              However, in reality, molecules are 3-dimensional objects with specific shapes and angles.
            </p>
            <p className="mb-4">
              Understanding the shape is crucial because the shape determines how the molecule interacts with others (e.g., how enzymes fit into substrates in biology, or why oil and water don't mix).
            </p>
            <KeyPoint>
              🎈 <strong>Key Concept:</strong> Atoms in a molecule spread out as much as possible to give their electrons space.
            </KeyPoint>
          </SubSection>

          <SubSection title="18.2 What is VSEPR Theory?">
            <DefinitionBox>
              <strong>VSEPR Theory (Valence Shell Electron Pair Repulsion):</strong> A model used to predict the geometry of molecules based on the idea that electron pairs around a central atom will repel each other and move as far apart as possible.
            </DefinitionBox>
            <p className="mb-4">Let's break down the name:</p>
            <ul className="list-disc ml-6 mb-4 space-y-1">
              <li><strong>Valence Shell:</strong> We only care about the outer electrons.</li>
              <li><strong>Electron Pair:</strong> Electrons exist in pairs (bonding pairs or lone pairs).</li>
              <li><strong>Repulsion:</strong> Electrons are negatively charged. Like charges repel. They hate each other!</li>
            </ul>
            <Analogy>
              Imagine tying several balloons together at the knot. The balloons (electron pairs) automatically push against each other until they point in opposite directions to get maximum space.
            </Analogy>
          </SubSection>

          <SubSection title="18.3 The Hierarchy of Repulsion">
            <p className="mb-4">
              Not all electron pairs are created equal. Some are "fatter" and take up more space than others.
            </p>
            <div className="space-y-3">
               <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                  <span className="font-bold text-red-700">Lone Pairs (LP):</span> These are held by only one nucleus. They are fat and spread out close to the central atom. They repel the most.
               </div>
               <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                  <span className="font-bold text-blue-700">Bonding Pairs (BP):</span> These are stretched between two nuclei. They are thinner and take up less space.
               </div>
            </div>
            <KeyPoint>
               📉 <strong>Repulsion Strength Order:</strong><br/>
               Lone Pair-Lone Pair &gt; Lone Pair-Bonding Pair &gt; Bonding Pair-Bonding Pair
            </KeyPoint>
            <p className="text-sm text-gray-600 mt-2">
               Translation: Lone pairs push everything else away strongly, squeezing the bond angles closer together.
            </p>
          </SubSection>

          <SubSection title="18.4 Shape 1: Linear (2 Electron Domains)">
             <p className="mb-4">
                Occurs when a central atom has <strong>2 bonding pairs</strong> and <strong>0 lone pairs</strong>.
             </p>
             <p className="mb-4">
                To get as far apart as possible, the two bonds point in opposite directions.
             </p>
             <div className="flex flex-col md:flex-row items-center justify-around bg-gray-50 p-6 rounded-lg">
                <div className="text-center mb-4 md:mb-0">
                   <div className="text-4xl font-bold text-gray-800">180°</div>
                   <div className="text-sm text-gray-500">Bond Angle</div>
                </div>
                <div className="h-16 flex items-center justify-center">
                   <div className="w-8 h-8 rounded-full bg-green-500"></div>
                   <div className="w-24 h-1 bg-gray-800"></div>
                   <div className="w-10 h-10 rounded-full bg-blue-600 border-2 border-white z-10"></div>
                   <div className="w-24 h-1 bg-gray-800"></div>
                   <div className="w-8 h-8 rounded-full bg-green-500"></div>
                </div>
                <div className="text-center">
                   <div className="font-bold">Examples</div>
                   <div>BeCl₂, CO₂</div>
                </div>
             </div>
          </SubSection>

          <SubSection title="18.5 Shape 2: Trigonal Planar (3 Electron Domains)">
             <p className="mb-4">
                Occurs when a central atom has <strong>3 bonding pairs</strong> and <strong>0 lone pairs</strong>.
             </p>
             <p className="mb-4">
                The bonds point to the corners of a triangle. It is flat (planar).
             </p>
             <div className="flex flex-col md:flex-row items-center justify-around bg-gray-50 p-6 rounded-lg">
                <div className="text-center mb-4 md:mb-0">
                   <div className="text-4xl font-bold text-gray-800">120°</div>
                   <div className="text-sm text-gray-500">Bond Angle</div>
                </div>
                <div className="relative w-40 h-40 flex items-center justify-center">
                   {/* Central Atom */}
                   <div className="w-10 h-10 rounded-full bg-blue-600 border-2 border-white z-10 absolute"></div>
                   {/* Bonds */}
                   <div className="absolute w-1 h-20 bg-gray-800 -translate-y-10"></div>
                   <div className="absolute w-1 h-20 bg-gray-800 translate-y-5 translate-x-8 rotate-[120deg] origin-top"></div>
                   <div className="absolute w-1 h-20 bg-gray-800 translate-y-5 -translate-x-8 -rotate-[120deg] origin-top"></div>
                   {/* Terminal Atoms */}
                   <div className="absolute top-0 w-6 h-6 rounded-full bg-green-500"></div>
                   <div className="absolute bottom-4 right-2 w-6 h-6 rounded-full bg-green-500"></div>
                   <div className="absolute bottom-4 left-2 w-6 h-6 rounded-full bg-green-500"></div>
                </div>
                <div className="text-center mt-4 md:mt-0">
                   <div className="font-bold">Examples</div>
                   <div>BF₃, AlCl₃</div>
                </div>
             </div>
          </SubSection>

          <SubSection title="18.6 Shape 3: Tetrahedral Family (4 Electron Domains)">
             <p className="mb-4">
                This is the most common and interesting group. The "Parent" shape has 4 electron domains. Depending on how many are bonds vs. lone pairs, the shape changes.
             </p>

             <SubSubSection title="A. Perfect Tetrahedral (4 Bonds, 0 Lone Pairs)">
                <p>Imagine a tripod with a camera on top sticking straight up.</p>
                <div className="flex items-center justify-between bg-white p-4 rounded border border-gray-200 mb-4">
                   <div>
                      <div className="font-bold text-blue-700">Shape: Tetrahedral</div>
                      <div>Angle: <strong>109.5°</strong></div>
                      <div>Example: Methane (CH₄)</div>
                   </div>
                   <div className="text-3xl">🏗️</div>
                </div>
                <p className="text-sm mb-4">Because it's 3D, the angle is larger than 90°. It's 109.5°.</p>
             </SubSubSection>

             <SubSubSection title="B. Pyramidal (3 Bonds, 1 Lone Pair)">
                <p>Start with a Tetrahedral, but remove the top atom and replace it with an invisible, fat <strong>Lone Pair</strong>.</p>
                <div className="flex items-center justify-between bg-white p-4 rounded border border-gray-200 mb-4">
                   <div>
                      <div className="font-bold text-purple-700">Shape: Pyramidal</div>
                      <div>Angle: <strong>107°</strong></div>
                      <div>Example: Ammonia (NH₃)</div>
                   </div>
                   <div className="text-3xl">👻</div>
                </div>
                <p className="text-sm mb-4">
                   <strong>Why 107°?</strong> The fat Lone Pair at the top pushes the 3 bonding legs down, squeezing the angle from 109.5° to 107°.
                </p>
             </SubSubSection>

             <SubSubSection title="C. Bent or V-Shaped (2 Bonds, 2 Lone Pairs)">
                <p>Start with Tetrahedral, replace the top AND one side with Lone Pairs.</p>
                <div className="flex items-center justify-between bg-white p-4 rounded border border-gray-200 mb-4">
                   <div>
                      <div className="font-bold text-red-700">Shape: Bent / V-Shaped</div>
                      <div>Angle: <strong>104.5°</strong></div>
                      <div>Example: Water (H₂O)</div>
                   </div>
                   <div className="text-3xl">🌊</div>
                </div>
                <p className="text-sm mb-4">
                   <strong>Why 104.5°?</strong> Now there are TWO fat Lone Pairs pushing down. They squeeze the remaining two bonds even closer together.
                </p>
             </SubSubSection>
          </SubSection>

          <SubSection title="18.7 Summary Table of Shapes">
            <div className="overflow-x-auto my-5 shadow-sm rounded-lg border border-gray-200">
              <table className="w-full border-collapse bg-white min-w-[600px]">
                <thead>
                  <tr>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Total Pairs</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Bond Pairs</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Lone Pairs</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Shape Name</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Bond Angle</th>
                    <th className="bg-[#667eea] text-white p-3 text-left font-bold">Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#e9ecef]">
                    <td className="p-3 font-bold">2</td>
                    <td className="p-3">2</td>
                    <td className="p-3">0</td>
                    <td className="p-3 text-blue-600 font-bold">Linear</td>
                    <td className="p-3">180°</td>
                    <td className="p-3">CO₂</td>
                  </tr>
                  <tr className="border-b border-[#e9ecef] bg-gray-50">
                    <td className="p-3 font-bold">3</td>
                    <td className="p-3">3</td>
                    <td className="p-3">0</td>
                    <td className="p-3 text-blue-600 font-bold">Trigonal Planar</td>
                    <td className="p-3">120°</td>
                    <td className="p-3">BF₃</td>
                  </tr>
                  <tr className="border-b border-[#e9ecef]">
                    <td className="p-3 font-bold">4</td>
                    <td className="p-3">4</td>
                    <td className="p-3">0</td>
                    <td className="p-3 text-blue-600 font-bold">Tetrahedral</td>
                    <td className="p-3">109.5°</td>
                    <td className="p-3">CH₄</td>
                  </tr>
                  <tr className="border-b border-[#e9ecef]">
                    <td className="p-3 font-bold">4</td>
                    <td className="p-3">3</td>
                    <td className="p-3 text-red-500 font-bold">1</td>
                    <td className="p-3 text-purple-600 font-bold">Pyramidal</td>
                    <td className="p-3">107°</td>
                    <td className="p-3">NH₃</td>
                  </tr>
                  <tr className="border-b border-[#e9ecef]">
                    <td className="p-3 font-bold">4</td>
                    <td className="p-3">2</td>
                    <td className="p-3 text-red-500 font-bold">2</td>
                    <td className="p-3 text-purple-600 font-bold">Bent / V-Shape</td>
                    <td className="p-3">104.5°</td>
                    <td className="p-3">H₂O</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <MemoryTip>
               💡 <strong>Angle Trick:</strong> Start at 109.5°. Every time you swap a Bond Pair for a Lone Pair, subtract roughly 2.5°. <br/>
               109.5° (0 LP) → 107° (1 LP) → 104.5° (2 LP).
            </MemoryTip>
          </SubSection>
        </Section>

        {/* SECTION 19 */}
        <Section id="section19" title="Section 19: Electronegativity and Polarity">
          <SubSection title="19.1 What is Electronegativity?">
            <DefinitionBox>
              <strong>Electronegativity:</strong> A measure of the tendency of an atom to attract a bonding pair of electrons towards itself in a covalent bond.
            </DefinitionBox>
            <p className="mb-4">
              We know covalent bonds involve sharing electrons. But is that sharing always fair? 
              Imagine two children sharing a toy. If one child is stronger or greedier, they might pull the toy closer to themselves.
            </p>
            <Analogy>
              Think of a covalent bond as a <strong>Tug-of-War</strong>. The electrons are the rope. Electronegativity is how strong each team (atom) is. If one team is much stronger, the rope (electrons) will spend more time on their side.
            </Analogy>
          </SubSection>

          <SubSection title="19.2 The Periodic Trend (Who is the Strongest?)">
            <p className="mb-4">
              Electronegativity values are not random. They follow a strict pattern on the Periodic Table.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
               <div className="bg-red-50 p-4 rounded border border-red-200">
                  <h4 className="font-bold text-red-700 text-lg mb-2">The Champions (High Values)</h4>
                  <p className="text-sm">Found in the <strong>Top Right</strong> corner (excluding Noble Gases).</p>
                  <p className="mt-2 font-bold">Fluorine (F) is the most electronegative element.</p>
               </div>
               <div className="bg-blue-50 p-4 rounded border border-blue-200">
                  <h4 className="font-bold text-blue-700 text-lg mb-2">The Weaklings (Low Values)</h4>
                  <p className="text-sm">Found in the <strong>Bottom Left</strong> corner.</p>
                  <p className="mt-2 font-bold">Francium (Fr) and Cesium (Cs) are the least electronegative.</p>
               </div>
            </div>
            <KeyPoint>
               🏆 <strong>The "Big Four" to Remember:</strong><br/>
               Fluorine &gt; Oxygen &gt; Nitrogen &gt; Chlorine.<br/>
               Remember: <strong>"FONCl"</strong> (Sounds like Phone Call). These guys are electron bullies!
            </KeyPoint>
          </SubSection>

          <SubSection title="19.3 Types of Covalent Bonds (The Spectrum)">
            <p className="mb-4">
              Depending on the difference in "strength" (electronegativity) between the two atoms, we get different types of bonds.
            </p>

            <SubSubSection title="A. Non-Polar Covalent Bond (Equal Sharing)">
               <p>Occurs between two identical atoms (or atoms with very similar electronegativity).</p>
               <p><strong>Example:</strong> Cl–Cl or H–H.</p>
               <p>Since both atoms pull with equal strength, the electrons are exactly in the middle. The bond is perfectly balanced.</p>
            </SubSubSection>

            <SubSubSection title="B. Polar Covalent Bond (Unequal Sharing)">
               <p>Occurs between two different non-metals where one is significantly stronger than the other.</p>
               <p><strong>Example:</strong> H–Cl.</p>
               <ul className="list-disc ml-6 mb-2 text-sm">
                 <li>Chlorine is strong (High Electronegativity).</li>
                 <li>Hydrogen is weak (Low Electronegativity).</li>
                 <li>Chlorine pulls the electron pair closer to itself.</li>
               </ul>
               <p><strong>Result:</strong> Chlorine becomes slightly negative (<strong>δ-</strong>), and Hydrogen becomes slightly positive (<strong>δ+</strong>). This separation of charge is called a <strong>Dipole</strong>.</p>
            </SubSubSection>
          </SubSection>

          <SubSection title="19.4 Bond Polarity vs. Molecular Polarity">
             <p className="mb-4">
               This is the most common trap for students! Just because a molecule <em>has</em> polar bonds doesn't mean the molecule itself is polar.
             </p>
             <KeyPoint>
               📐 <strong>The Symmetry Rule:</strong><br/>
               To determine if a molecule is polar, you must look at its <strong>Shape</strong>.
             </KeyPoint>

             <div className="space-y-6 mt-4">
                <div className="bg-white p-4 rounded border-l-4 border-green-500 shadow-sm">
                   <h4 className="font-bold text-green-700">Case 1: Polar Bonds + Symmetry = Non-Polar Molecule</h4>
                   <p className="text-sm mt-1">If the polar bonds pull in opposite directions with equal force, they <strong>cancel out</strong>.</p>
                   <div className="mt-2 p-2 bg-gray-50 rounded text-sm">
                      <strong>Example: Carbon Dioxide (CO₂)</strong><br/>
                      Shape: Linear (O = C = O)<br/>
                      Oxygen pulls left. Oxygen pulls right. The tug-of-war is a draw. The molecule is neutral overall.
                   </div>
                </div>

                <div className="bg-white p-4 rounded border-l-4 border-red-500 shadow-sm">
                   <h4 className="font-bold text-red-700">Case 2: Polar Bonds + Asymmetry = Polar Molecule</h4>
                   <p className="text-sm mt-1">If the pulls do not cancel out, or if there are lone pairs creating an imbalance, the molecule has a <strong>Net Dipole</strong>.</p>
                   <div className="mt-2 p-2 bg-gray-50 rounded text-sm">
                      <strong>Example: Water (H₂O)</strong><br/>
                      Shape: Bent / V-Shaped.<br/>
                      Oxygen pulls electrons up from both Hydrogens. The two pulls add up. The top of the molecule is negative, the bottom is positive. Water is very polar!
                   </div>
                </div>
             </div>
          </SubSection>

          <SubSection title="19.5 Why Does Polarity Matter?">
             <p className="mb-4">
                Polarity dictates how substances interact with the world.
             </p>
             <ul className="list-disc ml-6 mb-4 space-y-2">
                <li><strong>Solubility:</strong> "Like dissolves Like". Polar substances (sugar) dissolve in polar solvents (water). Non-polar (oil) does not dissolve in water.</li>
                <li><strong>Boiling Points:</strong> Polar molecules stick together like magnets (Dipole-Dipole forces), making them harder to boil than non-polar molecules of similar size.</li>
             </ul>
          </SubSection>
        </Section>

        {/* SECTION 20 */}
        <Section id="section20" title="Section 20: Bond Energy and Strength">
          <SubSection title="20.1 What is Bond Energy?">
            <DefinitionBox>
              <strong>Bond Energy (Bond Enthalpy):</strong> The amount of energy required to break one mole of a specific bond in a gaseous molecule. It is a measure of bond strength.
            </DefinitionBox>
            <p className="mb-4">
              We know that atoms bond to become stable. Being stable means being at a <strong>lower energy level</strong>. 
              Therefore, if you want to break a bond (make the atoms unstable again), you must pay energy.
            </p>
            <KeyPoint>
              💪 <strong>The Concept:</strong> High Bond Energy = Strong Bond = Hard to Break.
            </KeyPoint>
          </SubSection>

          <SubSection title="20.2 Bond Breaking vs. Bond Forming">
            <p className="mb-4">
              Chemical reactions are simply the process of breaking old bonds and making new ones. Energetically, these two processes are opposites.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
               <div className="bg-red-50 p-5 rounded border border-red-300 shadow-sm">
                  <h4 className="font-bold text-red-800 text-lg mb-2">Bond Breaking (Endothermic)</h4>
                  <p className="text-sm"><strong>Requires Energy (+).</strong></p>
                  <p className="text-sm mt-2">You must put energy IN to pull atoms apart against their attraction.</p>
                  <p className="text-xs mt-2 text-gray-600">Like snapping a stick—you have to apply force.</p>
               </div>
               <div className="bg-green-50 p-5 rounded border border-green-300 shadow-sm">
                  <h4 className="font-bold text-green-800 text-lg mb-2">Bond Forming (Exothermic)</h4>
                  <p className="text-sm"><strong>Releases Energy (-).</strong></p>
                  <p className="text-sm mt-2">When atoms snap together, they release excess energy to become stable.</p>
                  <p className="text-xs mt-2 text-gray-600">Like two magnets clapping together—sound/energy is released.</p>
               </div>
            </div>
            <Analogy>
               Think of an atom in a bond as being stuck in a deep valley (energy well). To get it out (break the bond), you have to push it up the hill (input energy). If it falls back into the valley (forms a bond), it releases the energy it gained.
            </Analogy>
          </SubSection>

          <SubSection title="20.3 Factors Affecting Bond Strength">
             <p className="mb-4">
                Why are some bonds harder to break than others? It comes down to how tightly the nuclei are holding the shared electrons.
             </p>

             <SubSubSection title="A. Bond Order (Number of Bonds)">
                <p>The more pairs of electrons shared, the stronger the bond.</p>
                <div className="overflow-x-auto my-3">
                   <table className="w-full text-sm border-collapse">
                      <thead>
                         <tr className="bg-gray-100 border-b">
                            <th className="p-2 text-left">Bond Type</th>
                            <th className="p-2 text-left">Example</th>
                            <th className="p-2 text-left">Strength</th>
                            <th className="p-2 text-left">Length</th>
                         </tr>
                      </thead>
                      <tbody>
                         <tr className="border-b">
                            <td className="p-2">Single (-)</td>
                            <td className="p-2">C–C</td>
                            <td className="p-2 text-gray-600">Weakest</td>
                            <td className="p-2 text-gray-600">Longest</td>
                         </tr>
                         <tr className="border-b">
                            <td className="p-2">Double (=)</td>
                            <td className="p-2">C=C</td>
                            <td className="p-2 text-blue-600">Stronger</td>
                            <td className="p-2 text-blue-600">Shorter</td>
                         </tr>
                         <tr>
                            <td className="p-2">Triple (≡)</td>
                            <td className="p-2">C≡C</td>
                            <td className="p-2 text-green-600 font-bold">Strongest</td>
                            <td className="p-2 text-green-600 font-bold">Shortest</td>
                         </tr>
                      </tbody>
                   </table>
                </div>
                <p>Nitrogen gas (N≡N) is extremely unreactive because breaking that triple bond requires a massive amount of energy (945 kJ/mol).</p>
             </SubSubSection>

             <SubSubSection title="B. Atomic Size (Bond Length)">
                <p><strong>Rule:</strong> Smaller atoms form shorter, stronger bonds.</p>
                <p>When atoms are small, their nuclei can get closer to the shared pair of electrons. The attraction is stronger according to the laws of electrostatics (Coulomb's Law).</p>
                <p>Large atoms have "long" bonds because the nuclei are far apart and shielded by inner shells. These bonds are easier to snap.</p>
             </SubSubSection>
          </SubSection>

          <SubSection title="20.4 Bond Length">
             <DefinitionBox>
                <strong>Bond Length:</strong> The average distance between the nuclei of two bonded atoms.
             </DefinitionBox>
             <KeyPoint>
                📏 <strong>Relationship:</strong> Bond Length and Bond Strength are <strong>inversely proportional</strong>.<br/>
                Short Bond = Strong Bond.<br/>
                Long Bond = Weak Bond.
             </KeyPoint>
          </SubSection>

          <SubSection title="20.5 Case Study: The Hydrogen Halides">
             <p className="mb-4">
                Let's look at Group VII (Halogens) bonding with Hydrogen. As we go down the group, the halogen atom gets larger (more shells).
             </p>
             <div className="space-y-4 mt-4">
                <div className="bg-white p-4 rounded border border-gray-200 flex items-center justify-between">
                   <div>
                      <div className="font-bold text-lg">H–F</div>
                      <div className="text-sm text-gray-600">Smallest Halogen</div>
                   </div>
                   <div className="text-right">
                      <div className="font-bold text-green-600">Shortest Bond</div>
                      <div className="text-xs">Strongest (567 kJ/mol)</div>
                   </div>
                </div>
                <div className="bg-white p-4 rounded border border-gray-200 flex items-center justify-between opacity-80">
                   <div>
                      <div className="font-bold text-lg">H–Cl</div>
                   </div>
                   <div className="text-right">
                      <div className="text-sm">Medium</div>
                      <div className="text-xs">(431 kJ/mol)</div>
                   </div>
                </div>
                <div className="bg-white p-4 rounded border border-gray-200 flex items-center justify-between opacity-60">
                   <div>
                      <div className="font-bold text-lg">H–Br</div>
                   </div>
                   <div className="text-right">
                      <div className="text-sm">Longer</div>
                      <div className="text-xs">(366 kJ/mol)</div>
                   </div>
                </div>
                <div className="bg-white p-4 rounded border border-gray-200 flex items-center justify-between border-l-4 border-red-400">
                   <div>
                      <div className="font-bold text-lg">H–I</div>
                      <div className="text-sm text-gray-600">Largest Halogen</div>
                   </div>
                   <div className="text-right">
                      <div className="font-bold text-red-600">Longest Bond</div>
                      <div className="text-xs">Weakest (299 kJ/mol)</div>
                   </div>
                </div>
             </div>
             <p className="mt-4 text-sm">
                <strong>Result:</strong> Hydrogen Iodide (HI) decomposes very easily when heated because its bond is so long and weak. Hydrogen Fluoride (HF) is very stable and hard to break down.
             </p>
          </SubSection>
        </Section>
        
        {/* SECTION 21 */}
        <Section id="section21" title="Section 21: Sigma (σ) and Pi (π) Bonds">
          <SubSection title="21.1 Beyond the Lewis Structures">
            <p className="mb-4">
              Up until now, we have drawn bonds as simple lines (H–H or O=O). This is the Lewis model. 
              However, to understand why double bonds are reactive or why molecules have specific rigid shapes, we need to look at the <strong>orbitals</strong>.
            </p>
            <KeyPoint>
              🔭 <strong>Valence Bond Theory:</strong><br/>
              A covalent bond forms when two atomic orbitals (like s or p orbitals) overlap, and a pair of electrons with opposite spins occupies the overlapped region.
            </KeyPoint>
          </SubSection>

          <SubSection title="21.2 Sigma (σ) Bonds: The Strong Foundation">
             <DefinitionBox>
               <strong>Sigma (σ) Bond:</strong> A covalent bond formed by the <strong>head-on</strong> (axial) overlap of atomic orbitals. The electron density is concentrated along the axis connecting the two nuclei.
             </DefinitionBox>
             
             <p className="mb-4">This is the first bond that forms between any two atoms. It is the strongest type of covalent interaction because the overlap is maximum.</p>
             
             <SubSubSection title="Types of Sigma Overlap">
               <ul className="list-disc ml-6 space-y-2">
                 <li><strong>s-s overlap:</strong> Two spheres merging (e.g., H₂).</li>
                 <li><strong>s-p overlap:</strong> A sphere merging with a dumbbell (e.g., HCl).</li>
                 <li><strong>p-p (head-on):</strong> Two dumbbells colliding end-to-end (e.g., Cl₂).</li>
               </ul>
             </SubSubSection>

             <DiagramBox title="Sigma Bond Formation">
                <div className="flex flex-col gap-6 items-center">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-200 border border-blue-400 flex items-center justify-center">s</div>
                      <div className="text-xl">+</div>
                      <div className="w-12 h-12 rounded-full bg-blue-200 border border-blue-400 flex items-center justify-center">s</div>
                      <div className="text-xl">→</div>
                      <div className="w-20 h-12 rounded-full bg-blue-300 border border-blue-500 flex items-center justify-center">σ bond</div>
                   </div>
                   <p className="text-sm text-gray-600">Head-on overlap results in a single continuous cloud.</p>
                </div>
             </DiagramBox>

             <KeyPoint>
               🔄 <strong>Free Rotation:</strong><br/>
               Because the overlap is along the axis (like a skewer through a marshmallow), atoms joined by a sigma bond can rotate freely without breaking the bond.
             </KeyPoint>
          </SubSection>

          <SubSection title="21.3 Pi (π) Bonds: The Sideways Reinforcement">
             <DefinitionBox>
               <strong>Pi (π) Bond:</strong> A covalent bond formed by the <strong>sideways</strong> (lateral) overlap of parallel p-orbitals. The electron density is located <strong>above and below</strong> the internuclear axis.
             </DefinitionBox>

             <p className="mb-4">
               Pi bonds are the "extra" bonds. They only form <em>after</em> a sigma bond has already connected the atoms. They never exist alone.
             </p>

             <div className="bg-yellow-50 p-4 rounded border border-yellow-200 mb-4">
                <h4 className="font-bold text-yellow-800">Why are Pi bonds weaker?</h4>
                <p className="text-sm mt-1">
                  In a sideways overlap, the orbitals touch less than in a head-on collision. Less overlap = Weaker attraction. 
                  <br/><em>Note: A double bond (σ + π) is stronger than a single bond (σ), but the π part itself is weaker than the σ part.</em>
                </p>
             </div>

             <DiagramBox title="Pi Bond Formation">
                <div className="flex flex-col items-center">
                   <div className="flex items-center gap-4 h-32">
                      {/* P orbital 1 */}
                      <div className="flex flex-col items-center">
                         <div className="w-8 h-10 bg-red-200 rounded-t-full border border-red-400"></div>
                         <div className="w-2 h-2 bg-black rounded-full"></div>
                         <div className="w-8 h-10 bg-blue-200 rounded-b-full border border-blue-400"></div>
                      </div>
                      <div className="text-xl">+</div>
                      {/* P orbital 2 */}
                      <div className="flex flex-col items-center">
                         <div className="w-8 h-10 bg-red-200 rounded-t-full border border-red-400"></div>
                         <div className="w-2 h-2 bg-black rounded-full"></div>
                         <div className="w-8 h-10 bg-blue-200 rounded-b-full border border-blue-400"></div>
                      </div>
                      <div className="text-xl">→</div>
                      {/* Pi Bond */}
                      <div className="relative h-24 w-20 flex items-center justify-center">
                         <div className="absolute top-0 w-full h-8 bg-purple-300 rounded-full opacity-70 border border-purple-500"></div>
                         <div className="flex gap-4">
                            <div className="w-2 h-2 bg-black rounded-full"></div>
                            <div className="w-2 h-2 bg-black rounded-full"></div>
                         </div>
                         <div className="absolute bottom-0 w-full h-8 bg-purple-300 rounded-full opacity-70 border border-purple-500"></div>
                      </div>
                   </div>
                   <p className="text-sm text-gray-600 mt-2">Two parallel p-orbitals merge to form two lobes (one bond).</p>
                </div>
             </DiagramBox>
          </SubSection>

          <SubSection title="21.4 The Composition of Multiple Bonds">
             <p className="mb-4">Now we can define single, double, and triple bonds precisely:</p>
             
             <div className="overflow-x-auto my-4 shadow-sm rounded-lg border border-gray-200">
               <table className="w-full text-sm border-collapse">
                 <thead>
                   <tr className="bg-[#667eea] text-white">
                     <th className="p-3 text-left">Bond Type</th>
                     <th className="p-3 text-left">Composition</th>
                     <th className="p-3 text-left">Example</th>
                   </tr>
                 </thead>
                 <tbody>
                   <tr className="border-b bg-white">
                     <td className="p-3 font-bold">Single Bond</td>
                     <td className="p-3">1 Sigma (σ)</td>
                     <td className="p-3">Ethane (C–C)</td>
                   </tr>
                   <tr className="border-b bg-gray-50">
                     <td className="p-3 font-bold">Double Bond</td>
                     <td className="p-3">1 Sigma (σ) + 1 Pi (π)</td>
                     <td className="p-3">Ethene (C=C)</td>
                   </tr>
                   <tr className="bg-white">
                     <td className="p-3 font-bold">Triple Bond</td>
                     <td className="p-3">1 Sigma (σ) + 2 Pi (π)</td>
                     <td className="p-3">Ethyne (C≡C)</td>
                   </tr>
                 </tbody>
               </table>
             </div>
             
             <MemoryTip>
               💡 <strong>Remember:</strong> Every connection starts with a Sigma. Any extra lines you draw are Pi bonds.
             </MemoryTip>
          </SubSection>

          <SubSection title="21.5 Restricted Rotation">
             <p className="mb-4">
                This is a critical property of double bonds.
             </p>
             <ul className="list-disc ml-6 mb-4 space-y-2">
                <li><strong>Single Bonds (σ):</strong> Atoms can spin. Imagine holding a ball with one nail; it spins.</li>
                <li><strong>Double Bonds (σ + π):</strong> Atoms are <strong>LOCKED</strong>. The sideways Pi bond acts like a "clamp" above and below. If you twist the atoms, you would have to break the Pi bond (which costs too much energy).</li>
             </ul>
             
             <Analogy>
                <strong>The Nail Analogy:</strong><br/>
                • <strong>Single Bond:</strong> Nail two boards together with <strong>one</strong> nail. You can still swivel the boards.<br/>
                • <strong>Double Bond:</strong> Nail two boards together with <strong>two</strong> nails. They are now fixed in position. You cannot twist them without breaking the wood.
             </Analogy>

             <p className="mt-4">
                <strong>Consequence:</strong> This leads to <strong>Geometric Isomerism</strong> (Cis-Trans isomers) in organic chemistry. Since the molecule cannot rotate, "up" stays "up" and "down" stays "down".
             </p>
          </SubSection>
        </Section>

        {/* SECTION 22 */}
        <Section id="section22" title="Section 22: Hybridization (Mixing Orbitals)">
          <SubSection title="22.1 The Problem with Carbon (The Anomaly)">
            <p className="mb-4">
              Before we can understand complex molecules, we have to solve a mystery. Let's look at the Carbon atom again.
            </p>
            <p className="mb-4">
              <strong>Ground State Configuration:</strong> $1s^2 2s^2 2p^2$
            </p>
            <div className="flex gap-4 mb-4 justify-center font-mono text-sm">
               <div className="bg-gray-100 p-2 rounded border border-gray-300">
                  <div className="text-center font-bold">2s</div>
                  <div className="mt-1">⇅ (Full)</div>
               </div>
               <div className="bg-gray-100 p-2 rounded border border-gray-300">
                  <div className="text-center font-bold">2p_x</div>
                  <div className="mt-1">↑ (1)</div>
               </div>
               <div className="bg-gray-100 p-2 rounded border border-gray-300">
                  <div className="text-center font-bold">2p_y</div>
                  <div className="mt-1">↑ (1)</div>
               </div>
               <div className="bg-gray-100 p-2 rounded border border-gray-300">
                  <div className="text-center font-bold">2p_z</div>
                  <div className="mt-1">_ (Empty)</div>
               </div>
            </div>
            <p className="mb-4">
              <strong>The Problem:</strong> Carbon only has 2 unpaired electrons ($2p_x$ and $2p_y$). Logic says it should only form <strong>2 bonds</strong>. 
              But we know Methane ($CH_4$) exists, and Carbon forms <strong>4 bonds</strong>! Furthermore, all 4 bonds in methane are identical in energy and length.
            </p>
            <KeyPoint>
              ❓ <strong>The Question:</strong> How does Carbon form 4 identical bonds when its electrons are in different types of orbitals ($s$ and $p$)?
            </KeyPoint>
          </SubSection>

          <SubSection title="22.2 The Solution: Hybridization">
             <DefinitionBox>
               <strong>Hybridization:</strong> The process of mixing atomic orbitals of different energies (e.g., $s$ and $p$) to form a new set of identical &quot;hybrid&quot; orbitals.
             </DefinitionBox>
             
             <p className="mb-4">It happens in two steps:</p>
             <SubSubSection title="Step 1: Excitation (Promotion)">
                <p>One electron from the full $2s$ orbital absorbs energy and jumps up to the empty $2p_z$ orbital. Now Carbon has <strong>4 unpaired electrons</strong>.</p>
                <div className="text-center font-mono text-xs my-2 text-gray-500">2s: ↑, 2p: ↑ ↑ ↑ (4 potential bonds!)</div>
             </SubSubSection>
             
             <SubSubSection title="Step 2: Mixing (Hybridization)">
                <p>The atom mixes the $s$ orbital and the $p$ orbitals together like a smoothie. They are no longer $s$ or $p$; they are hybrids.</p>
             </SubSubSection>

             <Analogy>
                <strong>The Fruit Smoothie:</strong><br/>
                Imagine you have <strong>1 Banana</strong> ($s$-orbital, spherical) and <strong>3 Papayas</strong> ($p$-orbitals, dumbbell).<br/>
                If you put them in a blender, you don't get separate chunks of banana and papaya. You get <strong>4 glasses of "Banapaya" smoothie</strong>. All 4 glasses look and taste exactly the same.
             </Analogy>
          </SubSection>

          <SubSection title="22.3 Type 1: sp³ Hybridization (Single Bonds)">
             <p className="mb-4">
                This occurs when Carbon forms <strong>4 Single Bonds</strong> (e.g., Methane, Ethane).
             </p>
             <ul className="list-disc ml-6 mb-4 space-y-2">
                <li><strong>Mix:</strong> One $s$ orbital + Three $p$ orbitals ($p_x, p_y, p_z$).</li>
                <li><strong>Result:</strong> Four identical <strong>$sp^3$</strong> hybrid orbitals.</li>
                <li><strong>Shape:</strong> Tetrahedral ($109.5^\circ$).</li>
             </ul>
             <DiagramBox title="sp³ Formation">
                <div className="flex items-center justify-center gap-2">
                   <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center text-xs">s</div>
                   <div>+</div>
                   <div className="w-8 h-10 bg-red-200 rounded-full flex items-center justify-center text-xs">p</div>
                   <div className="w-8 h-10 bg-red-200 rounded-full flex items-center justify-center text-xs">p</div>
                   <div className="w-8 h-10 bg-red-200 rounded-full flex items-center justify-center text-xs">p</div>
                   <div>→</div>
                   <div className="bg-purple-100 p-2 rounded border border-purple-300 text-xs">
                      4 x sp³<br/>(Tetrahedral)
                   </div>
                </div>
             </DiagramBox>
             <KeyPoint>
                Example: In Methane ($CH_4$), the Carbon is $sp^3$ hybridized.
             </KeyPoint>
          </SubSection>

          <SubSection title="22.4 Type 2: sp² Hybridization (Double Bonds)">
             <p className="mb-4">
                This occurs when Carbon forms <strong>1 Double Bond</strong> (e.g., Ethene).
             </p>
             <p className="mb-4">
                To form a double bond, we need one Sigma bond and one <strong>Pi bond</strong>. Remember from Section 21: Pi bonds require a pure, unmixed $p$-orbital.
             </p>
             <ul className="list-disc ml-6 mb-4 space-y-2">
                <li><strong>Save:</strong> One $p$-orbital is left unmixed (to form the Pi bond).</li>
                <li><strong>Mix:</strong> One $s$ orbital + Two $p$ orbitals.</li>
                <li><strong>Result:</strong> Three identical <strong>$sp^2$</strong> hybrid orbitals.</li>
                <li><strong>Shape:</strong> Trigonal Planar ($120^\circ$).</li>
             </ul>
             <DiagramBox title="sp² Formation">
                <div className="flex items-center justify-center gap-2">
                   <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center text-xs">s</div>
                   <div>+</div>
                   <div className="w-8 h-10 bg-red-200 rounded-full flex items-center justify-center text-xs">p</div>
                   <div className="w-8 h-10 bg-red-200 rounded-full flex items-center justify-center text-xs">p</div>
                   <div className="mx-2 text-gray-400 text-xs">(1 p left alone)</div>
                   <div>→</div>
                   <div className="bg-purple-100 p-2 rounded border border-purple-300 text-xs">
                      3 x sp²<br/>(Triangular)
                   </div>
                </div>
             </DiagramBox>
          </SubSection>

          <SubSection title="22.5 Type 3: sp Hybridization (Triple Bonds)">
             <p className="mb-4">
                This occurs when Carbon forms <strong>1 Triple Bond</strong> (e.g., Ethyne).
             </p>
             <p className="mb-4">
                A triple bond needs one Sigma and <strong>two Pi bonds</strong>. We need to save two pure $p$-orbitals.
             </p>
             <ul className="list-disc ml-6 mb-4 space-y-2">
                <li><strong>Save:</strong> Two $p$-orbitals are left unmixed.</li>
                <li><strong>Mix:</strong> One $s$ orbital + One $p$ orbital.</li>
                <li><strong>Result:</strong> Two identical <strong>$sp$</strong> hybrid orbitals.</li>
                <li><strong>Shape:</strong> Linear ($180^\circ$).</li>
             </ul>
             <DiagramBox title="sp Formation">
                <div className="flex items-center justify-center gap-2">
                   <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center text-xs">s</div>
                   <div>+</div>
                   <div className="w-8 h-10 bg-red-200 rounded-full flex items-center justify-center text-xs">p</div>
                   <div className="mx-2 text-gray-400 text-xs">(2 p left alone)</div>
                   <div>→</div>
                   <div className="bg-purple-100 p-2 rounded border border-purple-300 text-xs">
                      2 x sp<br/>(Linear)
                   </div>
                </div>
             </DiagramBox>
          </SubSection>

          <SubSection title="22.6 Summary: The Cheat Code">
             <p className="mb-4">How do you instantly know the hybridization of an atom? Count the <strong>Electron Domains</strong> (atoms attached + lone pairs).</p>
             
             <div className="overflow-x-auto my-4 shadow-sm rounded-lg border border-gray-200">
               <table className="w-full text-sm border-collapse bg-white">
                 <thead>
                   <tr className="bg-[#667eea] text-white">
                     <th className="p-3 text-left">Domains</th>
                     <th className="p-3 text-left">Orbitals Needed</th>
                     <th className="p-3 text-left">Hybridization</th>
                     <th className="p-3 text-left">Geometry</th>
                   </tr>
                 </thead>
                 <tbody>
                   <tr className="border-b">
                     <td className="p-3 font-bold">4</td>
                     <td className="p-3">s + p + p + p</td>
                     <td className="p-3 font-bold text-blue-600">sp³</td>
                     <td className="p-3">Tetrahedral</td>
                   </tr>
                   <tr className="border-b bg-gray-50">
                     <td className="p-3 font-bold">3</td>
                     <td className="p-3">s + p + p</td>
                     <td className="p-3 font-bold text-purple-600">sp²</td>
                     <td className="p-3">Trigonal Planar</td>
                   </tr>
                   <tr>
                     <td className="p-3 font-bold">2</td>
                     <td className="p-3">s + p</td>
                     <td className="p-3 font-bold text-red-600">sp</td>
                     <td className="p-3">Linear</td>
                   </tr>
                 </tbody>
               </table>
             </div>
             
             <MemoryTip>
               💡 <strong>The Finger Trick:</strong><br/>
               Count the attached atoms on your fingers.<br/>
               • 2 Fingers? s, p. (sp)<br/>
               • 3 Fingers? s, p, p. (sp²)<br/>
               • 4 Fingers? s, p, p, p. (sp³)
             </MemoryTip>
          </SubSection>
        </Section>
        
        <div className="text-center text-gray-500 mt-10">
          <p>End of provided content.</p>
        </div>
      </Container>
      
      {/* Floating Action Button to scroll to TOC */}
      <button 
        onClick={scrollToTOC}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-[#667eea] hover:bg-[#764ba2] text-white p-2.5 md:p-3 rounded-full shadow-xl transition-all duration-300 z-50 border-2 border-white/20 active:scale-95"
        aria-label="Back to Table of Contents"
        title="Back to Table of Contents"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
        </svg>
      </button>
    </PageBackground>
  );
}

export default App;