// بنك أسئلة نظم التشغيل (Operating Systems)
const questions = [
    {
        question: "What is the primary role of the Operating System within the four components of a computer system structure?",
        options: [
            "To provide basic computing resources like CPU and memory",
            "To define the ways in which system resources are used to solve user problems",
            "To control and coordinate the use of hardware among various applications and users",
            "To act as a compiler or web browser for user interaction"
        ],
        correct: 2
    },
    {
        question: "What are the three main goals of an Operating System according to the source material?",
        options: [
            "Maximize resource utilization, prevent errors, and manage security",
            "Execute user programs, make the system convenient to use, and use hardware efficiently",
            "Manage memory, control I/O devices, and provide a user interface",
            "Load the kernel, handle interrupts, and perform CPU scheduling"
        ],
        correct: 1
    },
    {
        question: "Which of the following defines the applications that determine how system resources are utilized to solve user computing problems?",
        options: [
            "Hardware",
            "Operating System",
            "Application programs",
            "Users"
        ],
        correct: 2
    },
    {
        question: "How is the concept of efficiency often viewed differently between users seeking convenience and shared computer systems like mainframes?",
        options: [
            "Users primarily care about efficient hardware design, while mainframes prioritize battery life.",
            "Users prioritize convenience and ease of use, while mainframes must prioritize keeping all users happy and optimizing resource utilization.",
            "Shared computers focus on dedicated resources, while users focus on shared servers.",
            "Mainframes minimize user interface components, while users require complex interfaces."
        ],
        correct: 1
    },
    {
        question: "What is the definition of the kernel in the context of Operating System definitions?",
        options: [
            "Everything a vendor ships when you order an operating system",
            "A system program that ships with the operating system",
            "The one program running at all times on the computer",
            "An application program used for control"
        ],
        correct: 2
    },
    {
        question: "When is the bootstrap program typically loaded and executed in a computer system?",
        options: [
            "When the system performs a context switch",
            "At power-up or reboot",
            "When an application program requests I/O",
            "After the kernel has finished executing"
        ],
        correct: 1
    },
    {
        question: "Where is the bootstrap program generally stored, leading it to be known as firmware?",
        options: [
            "Main memory (RAM)",
            "Secondary storage (Hard Disk)",
            "ROM or EPROM",
            "CPU registers"
        ],
        correct: 2
    },
    {
        question: "How do one or more CPUs and device controllers connect to access shared memory in computer-system organization?",
        options: [
            "Through specialized memory channels dedicated to each device",
            "Through a local buffer assigned to each CPU",
            "Through a common bus",
            "By directly accessing local buffers of device controllers"
        ],
        correct: 2
    },
    {
        question: "What function does a device controller primarily perform after it has finished an I/O operation?",
        options: [
            "It moves data directly from main memory to the CPU.",
            "It transfers control back to the user program without interruption.",
            "It causes an interrupt to inform the CPU of completion.",
            "It modifies the Device-status table entry directly."
        ],
        correct: 2
    },
    {
        question: "Which of the following is defined as a software-generated interrupt caused either by an error or a user request?",
        options: [
            "Polling",
            "A trap or exception",
            "A vectored interrupt",
            "A context switch"
        ],
        correct: 1
    },
    {
        question: "How does an Operating System preserve the state of the CPU when an interrupt occurs?",
        options: [
            "By loading the interrupt vector into the CPU registers",
            "By storing registers and the program counter",
            "By immediately switching to the user program",
            "By executing the next instruction in sequence"
        ],
        correct: 1
    },
    {
        question: "What is the typical I/O structure behavior where the CPU is idled using a wait instruction until the next interrupt occurs?",
        options: [
            "Control returns to the user program only upon I/O completion.",
            "Control returns to the user program without waiting for I/O completion.",
            "The I/O request is immediately handled by a system call.",
            "The operating system performs simultaneous I/O processing."
        ],
        correct: 0
    },
    {
        question: "What is a system call used for in the I/O structure where control returns immediately to the user program without waiting for I/O completion?",
        options: [
            "To initialize the bootstrap loader",
            "To request the OS to allow the user program to wait for I/O completion",
            "To define the address of the interrupt service routine",
            "To determine which type of interrupt has occurred"
        ],
        correct: 1
    },
    {
        question: "What is the fundamental storage definition that represents a given computer architecture’s native unit of data?",
        options: [
            "Bit",
            "Byte",
            "Word",
            "Kilobyte"
        ],
        correct: 2
    },
    {
        question: "What value is conventionally assigned to a Kilobyte (KB) in computer storage measurements?",
        options: [
            "1,000 bytes",
            "1,024 bytes",
            "1,024^{2} bytes",
            "1 million bytes"
        ],
        correct: 1
    },
    {
        question: "Which of the following characteristics accurately describes main memory?",
        options: [
            "Provides large nonvolatile storage capacity",
            "The only large storage media the CPU can access directly, typically volatile",
            "Logically divided into tracks and sectors",
            "Always implemented using Solid-state disks"
        ],
        correct: 1
    },
    {
        question: "What determines the logical interaction between a hard disk device and the computer?",
        options: [
            "The magnetic recording material",
            "The disk surface tracks and sectors",
            "The disk controller",
            "The CPU registers"
        ],
        correct: 2
    },
    {
        question: "What is the principle defined as copying information into a faster storage system, where main memory can be viewed as an instance of this for secondary storage?",
        options: [
            "Partitioning",
            "Volatility",
            "Spooling",
            "Caching"
        ],
        correct: 3
    },
    {
        question: "What is the purpose of a Device Driver in the context of I/O management?",
        options: [
            "To decide between conflicting requests for efficient resource use",
            "To determine the size and replacement policy of the cache",
            "To provide a uniform interface between the controller and the kernel",
            "To initialize all aspects of the system at power-up"
        ],
        correct: 2
    },
    {
        question: "When information is not found in the cache (a cache miss), what action is taken next?",
        options: [
            "The operation is immediately terminated due to error.",
            "The data is copied to the cache and then used there.",
            "The system switches control to a lower priority job.",
            "The kernel data structure is reset."
        ],
        correct: 1
    },
    {
        question: "How does Direct Memory Access (DMA) reduce the overhead of high-speed I/O devices?",
        options: [
            "It allows the CPU to manage I/O entirely through polling.",
            "It generates one interrupt per byte transferred.",
            "It generates only one interrupt per block transferred, bypassing CPU intervention for data transfer.",
            "It utilizes shared memory solely for synchronization purposes."
        ],
        correct: 2
    },
    {
        question: "Which of the following is another term used to describe multiprocessor systems?",
        options: [
            "Stand-alone systems",
            "Resource-poor systems",
            "Tightly-coupled systems",
            "Embedded systems"
        ],
        correct: 2
    },
    {
        question: "What is the reliability advantage provided by multiprocessor systems?",
        options: [
            "Increased throughput",
            "Graceful degradation or fault tolerance",
            "Economy of scale",
            "Simplified programming challenges"
        ],
        correct: 1
    },
    {
        question: "What characterizes Asymmetric Multiprocessing?",
        options: [
            "All processors perform all tasks (symmetric).",
            "Each processor is assigned a specific task.",
            "It utilizes multi-chip and multicore architecture exclusively.",
            "It relies on distributed lock managers."
        ],
        correct: 1
    },
    {
        question: "What is the key characteristic of clustered systems compared to multiprocessor systems?",
        options: [
            "They rely on a single general-purpose processor.",
            "They consist of multiple systems working together.",
            "They implement only Symmetric Multiprocessing.",
            "They avoid sharing storage."
        ],
        correct: 1
    },
    {
        question: "What defines Asymmetric clustering?",
        options: [
            "Multiple nodes running applications and monitoring each other.",
            "The application must be written to use parallelization.",
            "The systems share storage via a SAN without failure survivability.",
            "One machine is held in hot-standby mode."
        ],
        correct: 3
    },
    {
        question: "What is the primary motivation for implementing Multiprogramming (Batch system)?",
        options: [
            "To provide an interactive computing environment",
            "To optimize usability and battery life",
            "To increase efficiency by keeping the CPU busy",
            "To allow execution of processes not completely in memory"
        ],
        correct: 2
    },
    {
        question: "When implementing timesharing (multitasking), what is the expected response time requirement for users?",
        options: [
            "It should be exactly 1 second.",
            "It should be less than 1 second.",
            "It should be greater than the required CPU burst time.",
            "It depends only on the degree of multiprogramming."
        ],
        correct: 1
    },
    {
        question: "What is the technique called when processes do not fit entirely in memory, and the OS moves them in and out to allow execution?",
        options: [
            "Virtual memory",
            "Paging",
            "Swapping",
            "Segmentation"
        ],
        correct: 2
    },
    {
        question: "What allows for the execution of processes that are not completely loaded into memory?",
        options: [
            "Multiprogramming",
            "Timesharing",
            "Swapping",
            "Virtual memory"
        ],
        correct: 3
    },
    {
        question: "Which entity is required to be held in memory along with at least one user program in a multiprogrammed system?",
        options: [
            "The application program code",
            "The operating system (resident monitor)",
            "The user interface component",
            "The interrupt vector"
        ],
        correct: 1
    },
    {
        question: "What is an example of a software interrupt (trap or exception)?",
        options: [
            "A device controller informing the CPU of completion",
            "A user request for an operating system service",
            "A timer count reaching zero",
            "A CPU competing for memory cycles"
        ],
        correct: 1
    },
    {
        question: "What is the fundamental purpose of Dual-mode operation in an Operating System?",
        options: [
            "To allow multiple CPUs to execute concurrently",
            "To optimize the timing of context switches",
            "To allow the OS to protect itself and other system components",
            "To provide virtual memory access"
        ],
        correct: 2
    },
    {
        question: "Which hardware mechanism provides the ability to distinguish when the system is running user code versus kernel code?",
        options: [
            "The program counter",
            "The instruction register",
            "The mode bit",
            "The bootstrap program"
        ],
        correct: 2
    },
    {
        question: "Where must certain instructions, designated as privileged, be executed?",
        options: [
            "In user mode",
            "In kernel mode",
            "In the virtual machine manager (VMM) mode",
            "In either user or kernel mode, depending on the error type"
        ],
        correct: 1
    },
    {
        question: "When a system call is made by a user program, how does the system transition between modes?",
        options: [
            "The system call resets the mode to user, and the return resets it to kernel.",
            "The system call loads the bootstrap program.",
            "The system call changes the mode to kernel, and the return from the call resets it to user.",
            "The mode bit is toggled by the hardware without software intervention."
        ],
        correct: 2
    },
    {
        question: "What is the primary function of the Timer mechanism in the operating system?",
        options: [
            "To measure the performance of I/O devices",
            "To prevent infinite loops or a process hogging resources",
            "To synchronize access to shared memory regions",
            "To manage the I/O device table"
        ],
        correct: 1
    },
    {
        question: "...is the definition of a process in the context of Operating Systems?",
        options: [
            "A passive entity stored on disk (executable file)",
            "A unit of memory dynamically allocated during run time",
            "A program in execution, which is an active entity",
            "A function parameter or local variable"
        ],
        correct: 2
    },
    {
        question: "How does a single-threaded process execute instructions?",
        options: [
            "By having multiple program counters per thread",
            "Concurrently using multiplexing of CPUs",
            "Sequentially, one instruction at a time, until completion",
            "By relying on the kernel to manage concurrency"
        ],
        correct: 2
    },
    {
        question: "Which of the following is an activity the operating system is responsible for in connection with Process Management?",
        options: [
            "Mapping files onto secondary storage",
            "Providing mechanisms for deadlock handling",
            "Keeping track of memory utilization",
            "Implementing device drivers"
        ],
        correct: 1
    },
    {
        question: "What is the goal of Memory Management activities concerning system performance?",
        options: [
            "To provide an interface for users to store and retrieve files",
            "To manage all resources for fair resource use",
            "To optimize CPU utilization and computer response to users",
            "To ensure fault tolerance through graceful degradation"
        ],
        correct: 2
    },
    {
        question: "What is the logical storage unit that the Operating System abstracts physical storage properties to in Storage Management?",
        options: [
            "Sector",
            "Track",
            "Directory",
            "File"
        ],
        correct: 3
    },
    {
        question: "Which of the following is an activity of File-System Management?",
        options: [
            "Disk scheduling",
            "Free-space management",
            "Mapping files onto secondary storage",
            "Controlling the degree of multiprogramming"
        ],
        correct: 2
    },
    {
        question: "What aspect of computer operation hinges critically on the disk subsystem and its algorithms, making proper mass-storage management centrally important?",
        options: [
            "The security defense against external attacks",
            "The ability to execute privileged instructions",
            "The speed of computer operation",
            "The process synchronization mechanisms"
        ],
        correct: 2
    },
    {
        question: "Which storage type includes magnetic tape and optical storage and is generally not required to be fast?",
        options: [
            "Main memory",
            "Secondary storage",
            "Solid-state disk",
            "Tertiary storage"
        ],
        correct: 3
    },
    {
        question: "What mechanism must a multiprocessor environment provide in hardware to ensure all CPUs have access to the most recent value of data, regardless of where it is stored?",
        options: [
            "Distributed lock management",
            "Process synchronization",
            "Cache coherency",
            "Context switching"
        ],
        correct: 2
    },
    {
        question: "What is the purpose of spooling within the memory management of the I/O subsystem?",
        options: [
            "Storing data temporarily while it is being transferred (buffering)",
            "Storing parts of data in faster storage (caching)",
            "The overlapping of output of one job with input of other jobs",
            "Providing a general device-driver interface"
        ],
        correct: 2
    },
    {
        question: "What is defined as any mechanism for controlling access of processes or users to resources defined by the Operating System?",
        options: [
            "Security",
            "Authentication",
            "Privilege escalation",
            "Protection"
        ],
        correct: 3
    },
    {
        question: "How does the Operating System utilize User IDs and associated numbers to control access?",
        options: [
            "They are used to determine which process should be swapped out of memory.",
            "They are associated with all files and processes of that user to determine access control.",
            "They define the resource allocation policy.",
            "They are primarily used for networking measurements."
        ],
        correct: 1
    },
    {
        question: "What mechanism allows a user to temporarily change to an effective ID with more rights?",
        options: [
            "User Authentication",
            "Group identification",
            "Privilege escalation",
            "Kernel mode transition"
        ],
        correct: 2
    },
    {
        question: "What is the search performance complexity for a balanced binary search tree used as a Kernel Data Structure?",
        options: [
            "O(n^{2})",
            "O(n)",
            "O(\lg n)",
            "O(1)"
        ],
        correct: 2
    },
    {
        question: "Which of the following are the leaders in mobile operating system environments, as mentioned in the text?",
        options: [
            "Microsoft Windows and Linux",
            "Apple iOS and Google Android",
            "UNIX and Solaris",
            "FreeBSD and MS-DOS"
        ],
        correct: 1
    },
    {
        question: "Which communication path is the most common protocol used to network systems together in a distributed computing environment?",
        options: [
            "Local Area Network (LAN)",
            "Wide Area Network (WAN)",
            "TCP/IP",
            "Personal Area Network (PAN)"
        ],
        correct: 2
    },
    {
        question: "What is the function of a File-server system in the Client-Server Computing environment?",
        options: [
            "Provides an interface for clients to request computational services.",
            "Manages all resources and allocates them efficiently.",
            "Provides an interface for clients to store and retrieve files.",
            "Defines the way system resources are used to solve user problems."
        ],
        correct: 2
    },
    {
        question: "What is the fundamental characteristic of nodes in a Peer-to-Peer (P2P) distributed system?",
        options: [
            "All nodes are fixed clients receiving services.",
            "One central lookup service manages all transactions.",
            "Nodes do not distinguish between clients and servers and may act as both.",
            "Nodes are resource poor and optimized for battery life."
        ],
        correct: 2
    },
    {
        question: "How does Emulation primarily differ from Virtualization?",
        options: [
            "Emulation is used when the source CPU type is different from the target type.",
            "Emulation requires the OS to be natively compiled for the CPU.",
            "Emulation is generally faster than interpretation.",
            "Emulation allows the VMM to run natively as the host."
        ],
        correct: 0
    },
    {
        question: "What is the logical extension of virtualization that uses virtualization as the base for its functionality and delivers computing and storage as a service across a network?",
        options: [
            "Client-Server Computing",
            "Distributed Computing",
            "Cloud Computing",
            "High-Performance Computing"
        ],
        correct: 2
    },
    {
        question: "Which Cloud service model provides a software stack ready for application use via the Internet, such as a database server?",
        options: [
            "Software as a Service (SaaS)",
            "Platform as a Service (PaaS)",
            "Infrastructure as a Service (IaaS)",
            "Hybrid Cloud"
        ],
        correct: 1
    },
    {
        question: "What is the defining requirement for correct operation in a Real-time Operating System?",
        options: [
            "All resources must be protected using a complex security policy.",
            "Processing must be done within well-defined fixed time constraints.",
            "The system must support Multiprocessing via kernel threads.",
            "The user interface must be provided by a GUI."
        ],
        correct: 1
    },
    {
        question: "What licensing model, associated with the Free Software Foundation (FSF), runs counter to copy protection and Digital Rights Management (DRM)?",
        options: [
            "Commercial Use License (CUL)",
            "Proprietary Software License (PSL)",
            "GNU Public License (GPL) - \"copyleft\"",
            "Shared-memory License (SML)"
        ],
        correct: 2
    },
    {
        question: "Which operating system service is responsible for loading a program into memory, running it, and ending its execution (normally or abnormally)?",
        options: [
            "User interface",
            "Program execution",
            "I/O operations",
            "File-system manipulation"
        ],
        correct: 1
    },
    {
        question: "What are the two primary models through which processes may exchange information in the Communications service?",
        options: [
            "Command-Line Interface (CLI) or Graphical User Interface (GUI)",
            "Shared memory or message passing",
            "Buffering or Caching",
            "System calls or system programs"
        ],
        correct: 1
    },
    {
        question: "What is the primary purpose of the Accounting services provided by the operating system?",
        options: [
            "To manage memory allocation and deallocation.",
            "To keep track of which users use how much and what kinds of computer resources.",
            "To implement process synchronization primitives.",
            "To provide mechanisms for file system manipulation."
        ],
        correct: 1
    },
    {
        question: "Which term refers to ensuring that all access to system resources is controlled?",
        options: [
            "Security",
            "Accounting",
            "Protection",
            "Resource Allocation"
        ],
        correct: 2
    },
    {
        question: "How is the Command-Line Interface (CLI) or command interpreter primarily executed?",
        options: [
            "By dynamically allocating memory regions using the shared-memory model.",
            "By fetching a command from the user and executing it.",
            "By interpreting Java bytecode in a virtual machine.",
            "By relying on graphics libraries for desktop metaphor display."
        ],
        correct: 1
    },
    {
        question: "When a CLI command is simply the name of a program, how does this affect the shell when adding new features?",
        options: [
            "It requires modification of the shell itself.",
            "It allows new features to be added without requiring shell modification.",
            "It necessitates the use of a microkernel structure.",
            "It requires a full system boot sequence."
        ],
        correct: 1
    },
    {
        question: "What type of interface uses a user-friendly desktop metaphor, typically interacting via a mouse, keyboard, and monitor?",
        options: [
            "Command-Line Interface (CLI)",
            "Batch interface",
            "Graphical User Interface (GUI)",
            "Touchscreen Interface"
        ],
        correct: 2
    },
    {
        question: "What is the programming interface to the services provided by the Operating System, often accessed via an Application Programming Interface (API)?",
        options: [
            "System Programs",
            "System Calls",
            "User Interface",
            "Application Programs"
        ],
        correct: 1
    },
    {
        question: "Which API is the most common standard for POSIX-based systems, including virtually all versions of UNIX, Linux, and Mac OS X?",
        options: [
            "Win32 API",
            "Java API",
            "POSIX API",
            "Cocoa Touch API"
        ],
        correct: 2
    },
    {
        question: "What structure maintains a table indexed according to the number associated with each system call during implementation?",
        options: [
            "The run-time support library",
            "The system-call interface",
            "The CPU register set",
            "The hardware mode bit"
        ],
        correct: 1
    },
    {
        question: "How are most details of the OS interface hidden from the programmer when using an API?",
        options: [
            "They are managed by the kernel using privileged instructions.",
            "They are automatically handled by the long-term scheduler.",
            "They are managed by the run-time support library included with the compiler.",
            "They are stored in the interrupt vector."
        ],
        correct: 2
    },
    {
        question: "Which parameter passing method is specifically mentioned as being utilized by Linux and Solaris?",
        options: [
            "Passing all parameters in registers.",
            "Parameters stored in a block/table in memory, and the address of the block passed in a register.",
            "Parameters pushed onto the stack by the program.",
            "Parameters stored in the device-status table."
        ],
        correct: 1
    },
    {
        question: "Which category of system calls includes functions for `wait for time` and `allocate and free memory`?",
        options: [
            "File management",
            "Device management",
            "Process control",
            "Information maintenance"
        ],
        correct: 2
    },
    {
        question: "Which of the following is a function handled by the Information Maintenance system call category?",
        options: [
            "Create and delete files",
            "Get and set process, file, or device attributes",
            "Request and release devices",
            "Allow and deny user access"
        ],
        correct: 1
    },
    {
        question: "In the context of MS-DOS, what happens to memory when a program is loaded to run?",
        options: [
            "The program is loaded into a separate process memory space.",
            "The program is loaded, overwriting all of memory except the kernel.",
            "The kernel is swapped out to secondary storage.",
            "Only a portion of the program is loaded, using virtual memory."
        ],
        correct: 1
    },
    {
        question: "Which system call is used in FreeBSD by the shell to load a program into the newly created process's memory space?",
        options: [
            "fork()",
            "wait()",
            "exit()",
            "exec()"
        ],
        correct: 3
    },
    {
        question: "What typically defines the user’s view of the operation system, rather than the actual system calls?",
        options: [
            "The hardware architecture",
            "The system programs",
            "The bootstrap loader",
            "The kernel data structures"
        ],
        correct: 1
    },
    {
        question: "Which type of system program includes text editors used to create and modify files?",
        options: [
            "Program loading and execution",
            "Status information",
            "File modification",
            "Background services"
        ],
        correct: 2
    },
    {
        question: "What is the essential principle concerning OS design that involves deciding \"What will be done\" separately from \"How to do it\"?",
        options: [
            "Fault Tolerance",
            "Policy:Mechanism separation",
            "Resource Allocation",
            "Kernel Data Structuring"
        ],
        correct: 1
    },
    {
        question: "Why is the separation of policy from mechanism a crucial design principle?",
        options: [
            "It ensures that all code can be written entirely in assembly language.",
            "It limits the OS to a simple, non-modular structure.",
            "It allows maximum flexibility if policy decisions need to be changed later.",
            "It guarantees O(\\lg n) search performance."
        ],
        correct: 2
    },
    {
        question: "Which language is primarily used today for implementing the main body of modern Operating Systems?",
        options: [
            "Assembly language",
            "Algol or PL/1",
            "C",
            "PERL or Python"
        ],
        correct: 2
    },
    {
        question: "What was the defining characteristic of the simple structure used by MS-DOS?",
        options: [
            "It was divided into modular layers.",
            "It was written to provide the most functionality in the least space and was not divided into modules.",
            "It provided robust separation between user and kernel modes.",
            "It relied heavily on message passing for interprocess communication."
        ],
        correct: 1
    },
    {
        question: "In the traditional UNIX operating system structure, what constitutes the kernel?",
        options: [
            "Everything above the physical hardware and below the system-call interface.",
            "Only the system programs and application programs.",
            "The user interface and the device drivers.",
            "The kernel data structures and the bootstrap loader."
        ],
        correct: 0
    },
    {
        question: "In a Layered Approach to OS structure, which principle must be followed regarding module functions?",
        options: [
            "Each layer must use functions of higher-level layers.",
            "Each layer uses functions and services of only lower-level layers.",
            "All layers must be implemented in the same programming language.",
            "Layer 0 must be the user interface."
        ],
        correct: 1
    },
    {
        question: "What is the key principle of the Microkernel System Structure regarding kernel size?",
        options: [
            "It centralizes all services within the kernel for security.",
            "It moves as much functionality as possible from the kernel into user space.",
            "It increases performance by avoiding all message passing.",
            "It requires a monolithic kernel approach."
        ],
        correct: 1
    },
    {
        question: "What is considered a significant detriment (disadvantage) of the microkernel structure?",
        options: [
            "It is more difficult to port to new architectures.",
            "It is less reliable because more code runs in kernel mode.",
            "The performance overhead of user space to kernel space communication.",
            "It complicates the extension of the OS functionality."
        ],
        correct: 2
    },
    {
        question: "Which API is used for developing applications for iOS?",
        options: [
            "POSIX API",
            "Java API",
            "Cocoa Touch Objective-C API",
            "Win32 API"
        ],
        correct: 2
    },
    {
        question: "What component of the Android architecture is responsible for translating Java class files compiled to bytecode into an executable that runs?",
        options: [
            "The Linux kernel",
            "The Application Framework",
            "The Dalvik virtual machine",
            "The Surface Manager"
        ],
        correct: 2
    },
    {
        question: "What is the name of the file generated by an Operating System failure that contains the kernel memory contents?",
        options: [
            "Log file",
            "Core dump file",
            "Crash dump file",
            "Registry file"
        ],
        correct: 2
    },
    {
        question: "What is the primary goal of Performance Tuning?",
        options: [
            "To increase the complexity of the PCB",
            "To improve performance by removing bottlenecks",
            "To maintain the system registry",
            "To write application programs in C++"
        ],
        correct: 1
    },
    {
        question: "What is the function of the bootstrap loader during the System Boot process?",
        options: [
            "It executes privileged instructions to protect the system.",
            "It stores the initial boot code in volatile memory.",
            "It locates the kernel, loads it into memory, and starts its execution.",
            "It sets the counter for the timer mechanism."
        ],
        correct: 2
    },
    {
        question: "...is the definition of a process?",
        options: [
            "A program stored passively on secondary storage",
            "A collection of resources managed by the kernel",
            "A program in execution",
            "A memory region allocated dynamically during run time"
        ],
        correct: 2
    },
    {
        question: "Which part of a process contains function parameters, return addresses, and local variables?",
        options: [
            "The text section (program code)",
            "The data section (global variables)",
            "The heap (dynamically allocated memory)",
            "The stack (temporary data)"
        ],
        correct: 3
    },
    {
        question: "Which state describes a process that is waiting to be assigned to a processor?",
        options: [
            "New",
            "Running",
            "Waiting",
            "Ready"
        ],
        correct: 3
    },
    {
        question: "Which information stored in the Process Control Block (PCB) indicates the priority and relevant queue pointers for scheduling?",
        options: [
            "Memory-management information",
            "CPU scheduling information",
            "I/O status information",
            "Accounting information"
        ],
        correct: 1
    },
    {
        question: "What is the fundamental difference in control structure introduced by a multi-threaded process compared to a single-threaded process?",
        options: [
            "A multi-threaded process manages memory sequentially.",
            "A multi-threaded process has multiple program counters per thread.",
            "A multi-threaded process requires only a single resource.",
            "A multi-threaded process eliminates the need for a CPU scheduler."
        ],
        correct: 1
    },
    {
        question: "What is the primary goal of the Process Scheduler?",
        options: [
            "To manage protection and security across the system.",
            "To hide the peculiarities of hardware devices from the user.",
            "To maximize CPU use and quickly switch processes onto the CPU for time sharing.",
            "To define the policy for memory allocation."
        ],
        correct: 2
    },
    {
        question: "Which queue maintained by the process scheduler consists of all processes residing in main memory that are ready and waiting to execute?",
        options: [
            "Job queue",
            "Device queue",
            "Ready queue",
            "Interrupt vector"
        ],
        correct: 2
    },
    {
        question: "What must be fast due to its frequent invocation (in milliseconds)?",
        options: [
            "The long-term scheduler",
            "The bootstrap program",
            "The short-term scheduler (CPU scheduler)",
            "The I/O device controller"
        ],
        correct: 2
    },
    {
        question: "What aspect of system operation does the Long-term scheduler primarily control?",
        options: [
            "The speed of I/O operations",
            "The size of the cache",
            "The response time of interactive computing",
            "The degree of multiprogramming"
        ],
        correct: 3
    },
    {
        question: "Which type of process spends more time doing I/O than computations, typically exhibiting many short CPU bursts?",
        options: [
            "CPU-bound process",
            "I/O-bound process",
            "Batch process",
            "System process"
        ],
        correct: 1
    },
    {
        question: "What is the main technique associated with the Medium-term scheduler used to decrease the degree of multiple programming?",
        options: [
            "Partitioning",
            "Swapping",
            "Caching",
            "Multitasking"
        ],
        correct: 1
    },
    {
        question: "Which type of process in iOS is controlled via the user interface and has few restrictions?",
        options: [
            "Background process",
            "Multi-threaded process",
            "Foreground process",
            "Service process"
        ],
        correct: 2
    },
    {
        question: "When the CPU switches to another process, what is the term for the action where the system must save the state of the old process and load the saved state for the new process?",
        options: [
            "Interrupt handling",
            "Trap generation",
            "Context switch",
            "Process synchronization"
        ],
        correct: 2
    },
    {
        question: "What is the primary characteristic of context-switch time?",
        options: [
            "It is dependent only on the complexity of the hardware.",
            "It is overhead, during which the system does no useful work.",
            "It is minimized by increasing the complexity of the OS and the PCB.",
            "It utilizes shared memory to speed up the process."
        ],
        correct: 1
    },
    {
        question: "How are processes generally identified and managed within the system?",
        options: [
            "Through the process state",
            "Via a process identifier (pid)",
            "By the location of the interrupt service routine",
            "Through the kernel memory address"
        ],
        correct: 1
    },
    {
        question: "Which UNIX system call is used to create a new process by the parent process?",
        options: [
            "exit()",
            "exec()",
            "wait()",
            "fork()"
        ],
        correct: 3
    },
    {
        question: "When a parent process terminates, and the operating system enforces that all its children must also terminate, what is this action called?",
        options: [
            "Process synchronization",
            "Cascading termination",
            "Process hogging",
            "Zombie cleanup"
        ],
        correct: 1
    },
    {
        question: "What is the status of a terminated child process if its parent process is still running but has failed to invoke the `wait()` system call?",
        options: [
            "Orphan",
            "Daemon",
            "Zombie",
            "Foreground process"
        ],
        correct: 2
    },
    {
        question: "In the Google Chrome Browser architecture, which process type runs in a \"sandbox,\" restricting disk and network I/O to minimize the effect of security exploits?",
        options: [
            "Browser process",
            "Plug-in process",
            "Renderer process",
            "Core services process"
        ],
        correct: 2
    },
    {
        question: "Which characteristic defines a cooperating process?",
        options: [
            "It cannot affect or be affected by the execution of another process.",
            "It must rely exclusively on message passing for IPC.",
            "It can affect or be affected by the execution of other processes, including sharing data.",
            "It must be single-threaded."
        ],
        correct: 2
    },
    {
        question: "What is the major issue that must be addressed when user processes communicate using the shared memory IPC model?",
        options: [
            "Defining the address space of the child process.",
            "Providing a mechanism for the user processes to synchronize their actions when accessing shared memory.",
            "Limiting the number of messages exchanged between processes.",
            "Ensuring that the communication path uses TCP/IP."
        ],
        correct: 1
    },
    {
        question: "What is the definition of a thread in the context of multithreaded computer systems?",
        options: [
            "A dynamically allocated memory region (heap).",
            "A complete program in execution (process).",
            "A fundamental unit of CPU utilization.",
            "A software-generated interrupt (trap)."
        ],
        correct: 2
    },
    {
        question: "Why is thread creation often preferred over process creation in terms of resource management?",
        options: [
            "Process creation simplifies code, whereas thread creation requires complex libraries.",
            "Process creation is light-weight, while thread creation is heavy-weight.",
            "Process creation is heavy-weight, while thread creation is light-weight and more economical.",
            "Threads do not require storage for program counters."
        ],
        correct: 2
    },
    {
        question: "What advantage of multithreading is particularly important for user interfaces, allowing continued execution even if part of the process is blocked?",
        options: [
            "Economy",
            "Scalability",
            "Resource Sharing",
            "Responsiveness"
        ],
        correct: 3
    },
    {
        question: "Which term implies that a system, typically a single processor/core, supports more than one task making progress through scheduling?",
        options: [
            "Parallelism",
            "Scalability",
            "Concurrency",
            "Fault tolerance"
        ],
        correct: 2
    },
    {
        question: "What is Data parallelism?",
        options: [
            "Distributing threads across cores, with each thread performing a unique operation.",
            "Distributing subsets of the same data across multiple cores, performing the same operation on each.",
            "The use of multiple hardware threads per core.",
            "The challenge of resolving data dependency issues."
        ],
        correct: 1
    },
    {
        question: "Which of the following is a primary thread library for managing user threads?",
        options: [
            "Linux Kernel Library (LKL)",
            "Solaris Green Threads (SGT)",
            "Windows threads",
            "Mac OS X threads (MOSX)"
        ],
        correct: 2
    },
    {
        question: "What is the major limitation of the Many-to-One multithreading model?",
        options: [
            "It requires complex kernel management.",
            "Creating a user-level thread requires creating a kernel thread.",
            "One thread blocking causes all threads to block, and multiple threads may not run in parallel on a multicore system.",
            "It must be bound to a specific kernel thread."
        ],
        correct: 2
    },
    {
        question: "Which operating system is an example of a system using the One-to-One multithreading model?",
        options: [
            "Solaris Green Threads",
            "GNU Portable Threads",
            "Windows",
            "Solaris prior to version 9"
        ],
        correct: 2
    },
    {
        question: "How does the Many-to-Many model address the limitations of the Many-to-One and One-to-One models?",
        options: [
            "It restricts the operating system to only one kernel thread.",
            "It allows the operating system to create a sufficient number of kernel threads to map to many user threads.",
            "It forces all user threads to execute simultaneously (true parallelism).",
            "It only allows user threads to be implemented via the Java virtual machine."
        ],
        correct: 1
    }
];