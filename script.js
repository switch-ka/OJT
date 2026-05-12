document.addEventListener("DOMContentLoaded", () => {
    // Progress bar
    const totalHoursRequired = 486;
    const hoursLoggedElement = document.getElementById("hours-logged");
    const progressFillElement = document.getElementById("progress-fill");
    const currentHours = parseInt(hoursLoggedElement.innerText) || 0;
    let percentageCompleted = (currentHours / totalHoursRequired) * 100;
    if (percentageCompleted > 100) percentageCompleted = 100;
    setTimeout(() => { progressFillElement.style.width = percentageCompleted + "%"; }, 300);

    // Weeks data (week 1 filled, weeks 2-9 are concise placeholders)
    const weeks = [
        {
            id: 1,
            title: 'Orientation, Planning, Design',
        date: 'March 01, 2026',
            summary: 'Introductions, project goals, and a plan for the Business Intelligence system for the Albay Provincial Agricultural Office.',
            did: [
                'Attended orientation and project briefing',
                "Presented past capstone work for mentor evaluation",
                'Defined core system goals and initial scope',
                'Selected a starter technology stack',
                'Created a Figma prototype and navigation flow'
            ],
            role: {
                text: 'Back-end team — focused on planning and infrastructure while the front-end is scoped.' ,
                tasks: [
                    'Draft database schema and relationships',
                    'Design RESTful API contracts',
                    'Create mock endpoints and JSON fixtures',
                    'Plan authentication and RBAC',
                    'Prepare repository layout and CI basics'
                ]
            },
            accomplishments: [
                'Team alignment and task assignment',
                'Clickable Figma prototype for main screens',
                'Tech stack and starter plan finalized'
            ],
            next: 'Convert Figma to HTML/CSS prototypes, initialize repo, and begin implementing API endpoints and mocks.',
            images: ['assets/doc2.jpg' ]
        }
    ];

    // Create placeholder weeks 2-9
    for (let i = 2; i <= 9; i++) {
        weeks.push({
            id: i,
            title: `Week ${i} — Work in progress`,
            date: '',
            summary: 'Summary pending. Will update after the week is completed.',
            did: [],
            role: { text: 'Back-end tasks in queue', tasks: [] },
            accomplishments: [],
            next: 'Update with actual activities.',
            images: []
        });
    }
        // Week 8: Resolving Conflicts and Continuing Improvements
        weeks[7] = {
            id: 8,
            title: 'Resolving Conflicts and Continuing Improvements',
            date: 'April 21, 2026',
            summary: 'This week we continued work toward deployment but faced technical challenges merging back-end components. We focused on resolving conflicts, stabilizing integration, and updating the front-end where new features were added.',
            did: [
                'Held the weekly progress meeting and discussed merging issues affecting deployment timelines',
                'Investigated version-control conflicts across back-end branches and coordinated fixes',
                'Reviewed differences in implementation between developers and planned integration steps',
                'Updated front-end elements to support new crop data and feature requests',
                'Continued remote work to coordinate fixes and integration checks'
            ],
            role: {
                text: 'Back-end focused — helped resolve merge conflicts as part of the team, implemented integration tests, and supported front-end adjustments that followed backend changes.',
                tasks: [
                    'Analyze and resolve conflicting backend changes across branches',
                    'Develop and maintain integration tests and CI checks to detect regressions and ensure data integrity',
                    'Adapt API schemas and endpoints to support newly requested features',
                    'Coordinate with front-end developers to apply necessary UI adjustments'
                ]
            },
            accomplishments: [
                'Team identified and addressed key merge conflicts',
                'Front-end updated to accommodate new data and features',
                'Integration stability improved through repeated tests during remote work'
            ],
            next: 'Continue resolving remaining integration issues, run end-to-end tests, and prepare a stable candidate for deployment.',
            images: []
        };

        // Move previous Week 8 content to Week 9 (Version Control & Deployment preparation)
        weeks[8] = {
            id: 9,
            title: 'Version Control Issues and Preparation for Deployment',
            date: 'May 05, 2026',
            summary: 'This week focused on resolving version-control merge issues that delayed deployment, stabilizing the backend, and preparing deployment artifacts and documentation.',
            did: [
                'Reported weekly progress and highlighted merging difficulties affecting deployment timelines',
                'Worked closely with the team to resolve backend merge conflicts and synchronize branches',
                'Adjusted API schemas and endpoints to support newly requested features',
                'Continued remote work while coordinating fixes and integration checks'
            ],
            role: {
                text: 'Back-end focused — prioritized resolving integration and merge issues, stabilizing the backend, and preparing deployment artifacts.',
                tasks: [
                    'Review and resolve conflicting backend changes across branches',
                    'Run integration and end-to-end tests to detect regressions and ensure data integrity',
                    'Update and validate API endpoints and data schemas to match frontend expectations',
                    'Prepare deployment artifacts, scripts, and automated checks for staging'
                ]
            },
            accomplishments: [
                'Team addressed major merge conflicts and synchronized backend branches',
                'API and data schema updates implemented to support new features',
                'Admin manual structure drafted and ready for final screenshots',
                'Progress continued under a work-from-home setup with coordinated integration checks'
            ],
            next: 'Coordinate remaining merges with the team, run full end-to-end tests, capture final screenshots, and complete the admin user manual for handover.',
            images: []
        };

        // Week 10: System Completion, Site Visit, and Deployment Phase
        weeks[9] = {
            id: 10,
            title: 'System Completion, Site Visit, and Deployment Phase',
            date: 'May 05, 2026',
            summary: 'During the tenth week the team completed the system and prepared it for deployment. We also hosted a site visit from our OJT professors and presented the project and supporting materials.',
            did: [
                'Finalized the remaining deliverable (admin-side user manual) and proofread content',
                'Completed final system testing, polish, and pre-deployment checks',
                'Presented the system during a site visit from OJT professors and the mentor',
                'Prepared deployment checklists and coordinated final implementation steps'
            ],
            role: {
                text: 'Back-end focused — stabilized backend for deployment and prepared deployment artifacts and automated checks.',
                tasks: [
                    'Coordinate final merge resolution with the team and resolve outstanding conflicts',
                    'Run integration and end-to-end tests and address regressions',
                    'Prepare deployment scripts, artifacts, and staging checks',
                    'Perform final stability and usability validations before go-live',
                    'Coordinate deployment and handover with mentor and team'
                ]
            },
            accomplishments: [
                'System development completed and passed final validation',
                'Successful site visit and presentation to OJT professors',
                'User manual drafted and handed off (documentation completed)',
                'Deployment artifacts and checklists prepared'
            ],
            next: 'Monitor the deployment, run post-deploy tests, and complete handover tasks with stakeholders.',
            images: ['assets/doc10.jpg']
        };

    // Replace placeholder for Week 2 with the real Week 2 entry (concise, same format as Week 1)
    weeks[1] = {
        id: 2,
        title: 'Front-End Dev, Syst Improvements',
        date: 'March 09, 2026',
        summary: 'This week we translated the Figma prototype into working interfaces, iterated on layouts and colors, and gathered feedback to refine data entry and filtering for the APAO system.',
        did: [
            'Converted prototype screens into front-end pages and components',
            'Adjusted layouts and color palette for improved readability',
            'Built and refined the login page UI and flow',
            'Reviewed data entry requirements with the mentor and adjusted the design to support filters',
            'Held a meeting with agricultural staff to collect real-world requirements'
        ],
        role: {
            text: 'Back-end team — collaborated closely with front-end to support integration and data flow.',
            tasks: [
                'Defined API contracts for authentication and data submission',
                'Provided mock endpoints and JSON fixtures for front-end testing',
                'Advised on data model changes driven by the mentor and agriculturist feedback'
            ]
        },
        accomplishments: [
            'Initial front-end prototype implemented and reviewed',
            'Login UI completed and aligned with system styling',
            'API contracts and mock data prepared for integration',
            'Data entry and filter requirements clarified with stakeholders'
        ],
        next: 'Integrate front-end with actual API endpoints, implement authentication, and refine filter UX based on testing and feedback.',
        images: ['assets/doc3.jpg']
    };

    // Week 3: Overcoming challenges and finalizing front-end layouts
    weeks[2] = {
        id: 3,
        title: 'Challenges, Finalizzation of Front-End Layouts',
        date: 'March 15, 2026',
        summary: 'This week we continued front-end development despite workspace interruptions, adapted to a temporary work location, and finalized several reusable interface components to ensure consistent layouts across the system.',
        did: [
            'Adapted to a temporary workspace and maintained development momentum',
            'Applied reusable components across pages to enforce consistency',
            'Finalized layout structures and navigation patterns',
            'Improved organization of UI sections and component reuse'
        ],
        role: {
            text: 'Back-end team — supported front-end completion by ensuring data contracts and providing test fixtures.',
            tasks: [
                'Updated API contracts to match finalized UI requirements',
                'Prepared JSON fixtures and mock endpoints for component testing',
                'Coordinated with front-end to clarify data shapes and usage'
            ]
        },
        accomplishments: [
            'Several core interface components finalized and documented',
            'Consistent layout and navigation patterns established',
            'Back-end test fixtures available for front-end verification'
        ],
        next: 'Begin integration tests between front-end components and API mocks, refine any mismatches, and continue component-driven development.',
        images: ['assets/doc4.jpg']
    };

    // Week 4: System Presentation and Final Adjustments
    weeks[3] = {
        id: 4,
        title: 'Presentation, Adjustments',
        date: 'March 28, 2026',
    summary: 'This week we merged individual front-end components into a single application, resolved merge conflicts as a team, and polished the interface in preparation for integration with the back-end.',
        did: [
            'Completed final front-end polish for consistent layouts and components',
            'Merged work from multiple branches into the main project and resolved conflicts as a team',
            'Tested combined features and fixed integration layout issues',
            'Improved navigation and overall user experience after merge'
        ],
        role: {
            text: 'Back-end team — supported final integration and ensured APIs matched the merged front-end expectations.',
            tasks: [
                'Validated API contracts against merged front-end requirements',
                'Helped diagnose integration issues and provided fixes for data inconsistencies',
                'Prepared backend test endpoints and automated checks for end-to-end flows'
            ]
        },
        accomplishments: [
            'Team successfully merged individual features into the main branch',
            'Resolved merge conflicts without data loss',
            'Polished UI and navigation post-merge',
            'Prepared the system for back-end integration and testing'
        ],
        next: 'Start full end-to-end integration with the back-end, write integration tests, and address any remaining UI/UX tweaks.',
        images: ['assets/doc5.png']
    };

    // Week 5: System Presentation and Final Adjustments (presentation, ownership discussion, backend progress)
    weeks[4] = {
        id: 5,
        title: 'Presentation, Ownership Discussion, and Back-End Work',
        date: 'March 28, 2026',
        summary: 'This week focused on presenting the system to APAO officials, discussing system ownership and responsibilities, and finishing back-end work to support the nearly complete front-end.',
        did: [
            'Presented the system features and UI to APAO officials and received feedback',
            'Discussed system ownership, post-internship arrangements, and developer responsibilities',
            'Back-end development: data processing, storage, and integration tasks',
            'Front-end debugging and layout adjustments to match backend data'
        ],
        role: {
            text: 'Back-end team — completed core functionality and ensured stable integration with the polished front-end.',
            tasks: [
                'Implemented data processing and storage routines',
                'Integrated back-end endpoints with front-end contracts',
                'Assisted front-end debugging by providing accurate fixtures and minor server-side fixes'
            ]
        },
        accomplishments: [
            'Successful system presentation to stakeholders',
            'Clarified ownership and professional responsibilities with mentor guidance',
            'Back-end modules implemented and integrated with front-end',
            'Front-end issues resolved and UI adjusted for compatibility'
        ],
        next: 'Finalize deployment plan, prepare handover documentation, and run end-to-end tests with stakeholders.',
        images: ['assets/doc6.jpg', 'assets/doc7.jpg']
    };

        // Week 6: Work From Home and Preparation for Deployment
        weeks[5] = {
            id: 6,
            title: 'WFH and Preparation for Deployment',
            date: 'April 09, 2026',
            summary: 'Holy Week shifted our schedule to remote work for part of the week. We used the time to finalize backend work, prepare deployment artifacts, and tidy documentation and learning materials.',
            did: [
                'Worked remotely with time tracking via ClickUp to log hours and tasks',
                'Focused on backend development: system logic, data processing, and DB connectivity',
                'Prepared deployment checklists and refined small modules and documentation',
                'Reviewed integration points and fixed minor inconsistencies'
            ],
            role: {
                text: 'Back-end focused — during this period I concentrated on validating backend changes and ensuring stability rather than authoring learning modules.',
                tasks: [
                    'Double-checked backend endpoints for errors and data consistency',
                    'Ran integration checks against mock and test data',
                    'Helped prepare deployment scripts and documentation for handover'
                ]
            },
            accomplishments: [
                'Backend stability improvements and cleaned up data handling',
                'Deployment checklist drafted and initial scripts prepared',
                'Minor UI-module polishing completed where needed'
            ],
            next: 'Execute deployment steps in a staging environment, run end-to-end tests, and finalize handover documentation for stakeholders.',
            images: []
        };

        // Week 11: Documentation Completion and Post-Deployment Support
        weeks[10] = {
            id: 11,
            title: 'Documentation Completion and Post-Deployment Support',
            date: 'May 09, 2026',
            summary: 'With the system deployed, this week focused on finishing academic requirements and providing post-deployment maintenance and support.',
            did: [
                'Completed weekly internship blogs and finalized narrative report',
                'Organized and prepared documents for submission to the professor',
                'Assisted the team in checking system issues and troubleshooting when needed',
                'Monitored deployed services and responded to minor incidents'
            ],
            role: {
                text: 'Back-end focused — provided post-deployment support, monitoring, and completed required documentation for handover and academic submission.',
                tasks: [
                    'Monitor deployed services and respond to incidents',
                    'Investigate and fix minor production issues',
                    'Maintain deployment scripts, backups, and basic runbooks',
                    'Update technical documentation and handover notes',
                    'Coordinate artifact submission and requirements with mentor and professor'
                ]
            },
            accomplishments: [
                'Completed internship documentation and weekly blogs',
                'Provided timely support for minor production incidents',
                'Ensured system remained stable during initial post-deployment period'
            ],
            next: 'Continue monitoring, finalize handover materials, and address any post-deploy follow-ups requested by stakeholders.',
            images: []
        };

        // Week 7: Progress Discussions and Ongoing Development
        weeks[6] = {
            id: 7,
            title: 'Progress Discussions and Ongoing Development',
            date: 'April 15, 2026',
            summary: 'This week focused on project progress meetings, stakeholder discussions, and supporting ongoing back-end development while making small supportive changes to the system.',
            did: [
                'Held an online group meeting to align on deployment targets and development progress',
                'Reported progress in-person for members who were nearby and received additional feature requests',
                'Back-end team continued finalizing system logic, data processing, and DB connections',
                'Made minor edits and improvements to support integration and admin workflows'
            ],
            role: {
                text: 'Back-end focused — I shifted my primary tasks to backend validation and support to match the project needs.',
                tasks: [
                    'Reviewed and improved backend modules in response to feature requests',
                    'Provided test fixtures and assisted with integration checks',
                    'Updated admin-side learning materials where backend changes affected workflows',
                    'Reviewed data flows, adjusted endpoints as necessary, and added integration tests'
                ]
            },
            accomplishments: [
                'Aligned the team on deployment timeline and priorities',
                'Processed new feature requests and planned backend changes',
                'Back-end progress continued with improved stability and integration readiness',
                'Admin documentation updated to reflect backend-driven workflow changes'
            ],
            next: 'Implement requested backend features, continue integration testing, and finalize admin documentation for handover.',
            images: ['assets/doc8.jpg']
        };

        // Insert the new Week 1 (user-provided content) and renumber all weeks so
        // the current week 1 becomes week 2, week 2 -> week 3, ..., week 11 -> week 12
        const newWeek1 = {
            // id will be adjusted below when we renumber
            id: 0,
            title: '1st week and Introduction/Orientation',
            date: 'February 23, 2026',
            summary: `During the first week of internship, we attended orientation regarding the internship program, workplace expectations, and projects overview. Our team discussed the features and objectives of the Business Intelligence System to be developed for the Albay Provincial Office. We also presented our previous capstone projects to allow our mentor to evaluate our technical skills and knowledge in different programming languages, frameworks, and tools. After several brainstorming sessions, the team finalized the technology stack to be used for deployment. I was assigned to the back-end development team, where we started creating system prototypes and layouts using Figma.`,
            did: [
                'Attended orientation and project briefing',
                'Presented previous capstone projects for mentor evaluation',
                'Discussed features and objectives of the Business Intelligence System for APAO',
                'Finalized technology stack after team brainstorming sessions',
                'Started creating system prototypes and layouts using Figma as part of the front-end/back-end collaboration'
            ],
            role: {
                text: 'Back-end team — I was assigned to back-end development where I focused on planning API contracts, data models, and integration points while collaborating with the UI/UX prototype work.',
                tasks: [
                    'Draft initial database schema and relationships',
                    'Sketch RESTful API contracts to support prototype flows',
                    'Coordinate with front-end prototyping to ensure data shapes and interactions',
                    'Prepare repository layout and CI basics for team onboarding'
                ]
            },
            accomplishments: [
                'Team alignment on project goals and tech stack',
                'Prototype flows established in Figma to guide implementation',
                'Initial backend planning and API contract sketches completed'
            ],
            next: 'Convert Figma prototypes to HTML/CSS, initialize repository, and begin implementing API endpoints and mocks.',
            images: ['assets/doc1.png']
        };

        // Prepend the new Week 1 and renumber all weeks so ids match their position (1..12)
        weeks.unshift(newWeek1);
        weeks.forEach((w, i) => { w.id = i + 1; });

    const container = document.getElementById('weeks-container');
    const nav = document.getElementById('weeks-nav');
    const select = document.getElementById('week-select');
    const expandAllBtn = document.getElementById('expand-all');
    const collapseAllBtn = document.getElementById('collapse-all');

    function createWeekCard(w) {
        const article = document.createElement('article');
        article.className = 'weekly-card';

        const header = document.createElement('div');
        header.className = 'card-header';
        header.innerHTML = `
            <div class="week-title">
                <h2>Week ${w.id}</h2>
                <div class="week-subtitle">${w.title}</div>
                <span class="date-range">${w.date}</span>
            </div>
            <span class="status-badge">Week ${w.id}</span>
        `;

        const content = document.createElement('div');
        content.className = 'entry-content';

        const summary = document.createElement('div');
        summary.innerHTML = `<h3>Week ${w.id} — Summary</h3><p>${w.summary}</p>`;

        const did = document.createElement('div');
        did.innerHTML = `<h4>What we did</h4>${w.did.length ? '<ul>' + w.did.map(i=>`<li>${i}</li>`).join('') + '</ul>' : '<p class="text-muted">None recorded yet.</p>'}`;

        const role = document.createElement('div');
        role.innerHTML = `<h4>My role</h4><p>${w.role.text}</p>` + (w.role.tasks.length ? '<ul>' + w.role.tasks.map(t=>`<li>${t}</li>`).join('') + '</ul>' : '');

        const acc = document.createElement('div');
        acc.innerHTML = `<h4>Key accomplishments</h4>` + (w.accomplishments.length ? '<ul>' + w.accomplishments.map(a=>`<li>${a}</li>`).join('') + '</ul>' : '<p class="text-muted">No accomplishments logged.</p>');

        const next = document.createElement('div');
        next.innerHTML = `<h4>Next steps</h4><p>${w.next}</p>`;

        content.appendChild(summary);
        content.appendChild(did);
        content.appendChild(role);
        content.appendChild(acc);
        content.appendChild(next);

        article.appendChild(header);
        article.appendChild(content);

        // Images
        if (w.images && w.images.length) {
            const gallery = document.createElement('div');
            gallery.className = 'photo-gallery';
            w.images.forEach(src => {
                const fig = document.createElement('figure');
                fig.className = 'photo-item';
                fig.innerHTML = `<img src="${src}" alt="week-${w.id}-photo" /><figcaption class="photo-caption"></figcaption>`;
                gallery.appendChild(fig);
            });
            article.appendChild(gallery);
        }

        // Collapse/expand behavior
        header.style.cursor = 'pointer';
        content.style.display = 'block';
        header.addEventListener('click', () => {
            content.style.display = content.style.display === 'none' ? 'block' : 'none';
        });

        return article;
    }

    // Render nav and select
    weeks.forEach(w => {
        // nav button
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.innerText = `W${w.id}`;
        btn.addEventListener('click', () => showOnlyWeek(String(w.id)));
        nav.appendChild(btn);

        // select option
        const opt = document.createElement('option');
        opt.value = w.id;
        opt.innerText = `Week ${w.id}`;
        select.appendChild(opt);
    });

    // Render week cards
    weeks.forEach(w => container.appendChild(createWeekCard(w)));

    // Assign ids to week articles for links and scrolling
    document.querySelectorAll('.weekly-card').forEach((card, i) => {
        card.id = `week-${weeks[i].id}`;
    });

    // Helper to show only one week (single-week view)
    function showOnlyWeek(id) {
        const targetId = `week-${id}`;
        document.querySelectorAll('.weekly-card').forEach(card => {
            card.hidden = card.id !== targetId;
        });
        // Update nav active state
        document.querySelectorAll('.weeks-nav button').forEach(b => {
            b.classList.toggle('active', b.innerText === `W${id}`);
        });
        // Update select value
        select.value = id;
        // Scroll to the single visible week
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }

    // select jump
    select.addEventListener('change', () => {
        const id = select.value;
        if (!id) return;
        showOnlyWeek(String(id));
    });

    // expand / collapse affect visible cards only
    expandAllBtn.addEventListener('click', () => {
        document.querySelectorAll('.weekly-card').forEach(card => {
            if (!card.hidden) {
                const c = card.querySelector('.entry-content');
                if (c) c.style.display = 'block';
            }
        });
    });
    collapseAllBtn.addEventListener('click', () => {
        document.querySelectorAll('.weekly-card').forEach(card => {
            if (!card.hidden) {
                const c = card.querySelector('.entry-content');
                if (c) c.style.display = 'none';
            }
        });
    });

    // Show week 1 by default in single-week mode
    showOnlyWeek('1');
});