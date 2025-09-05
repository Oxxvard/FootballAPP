// FootLive - Application de scores de football en direct
class FootLiveApp {
    constructor() {
        this.currentTab = 'live';
        this.updateInterval = null;
        this.data = {
            live_matches: [
                {
                    id: 1,
                    competition: { id: 2, name: "La Liga", country: "Spain", logo: "🇪🇸" },
                    home_team: { id: 6, name: "FC Barcelona", logo: "🔴🔵", country: "Spain" },
                    away_team: { id: 5, name: "Real Madrid", logo: "⚪", country: "Spain" },
                    status: "LIVE",
                    minute: 75,
                    score: { home: 2, away: 1 },
                    date: "2025-09-05",
                    time: "21:00"
                },
                {
                    id: 2,
                    competition: { id: 1, name: "Ligue 1", country: "France", logo: "🇫🇷" },
                    home_team: { id: 1, name: "Paris Saint-Germain", logo: "🔴🔵", country: "France" },
                    away_team: { id: 2, name: "Olympique de Marseille", logo: "⚪🔵", country: "France" },
                    status: "LIVE",
                    minute: 63,
                    score: { home: 1, away: 0 },
                    date: "2025-09-05",
                    time: "20:45"
                },
                {
                    id: 3,
                    competition: { id: 3, name: "Premier League", country: "England", logo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
                    home_team: { id: 7, name: "Manchester City", logo: "🔵", country: "England" },
                    away_team: { id: 8, name: "Liverpool", logo: "🔴", country: "England" },
                    status: "LIVE",
                    minute: 88,
                    score: { home: 3, away: 2 },
                    date: "2025-09-05",
                    time: "19:30"
                },
                {
                    id: 4,
                    competition: { id: 4, name: "Ligue des Champions", country: "Europe", logo: "🏆" },
                    home_team: { id: 9, name: "Bayern Munich", logo: "🔴", country: "Germany" },
                    away_team: { id: 10, name: "AC Milan", logo: "🔴⚫", country: "Italy" },
                    status: "LIVE",
                    minute: 42,
                    score: { home: 0, away: 1 },
                    date: "2025-09-05",
                    time: "21:15"
                }
            ],
            upcoming_matches: [
                {
                    id: 20,
                    competition: { id: 1, name: "Ligue 1", country: "France", logo: "🇫🇷" },
                    home_team: { id: 4, name: "Lyon", logo: "🔵⚪", country: "France" },
                    away_team: { id: 3, name: "AS Monaco", logo: "🔴⚪", country: "France" },
                    status: "SCHEDULED",
                    date: "2025-09-07",
                    time: "17:00",
                    score: { home: 0, away: 0 }
                },
                {
                    id: 21,
                    competition: { id: 2, name: "La Liga", country: "Spain", logo: "🇪🇸" },
                    home_team: { id: 5, name: "Real Madrid", logo: "⚪", country: "Spain" },
                    away_team: { id: 6, name: "FC Barcelona", logo: "🔴🔵", country: "Spain" },
                    status: "SCHEDULED",
                    date: "2025-09-08",
                    time: "20:30",
                    score: { home: 0, away: 0 }
                },
                {
                    id: 22,
                    competition: { id: 3, name: "Premier League", country: "England", logo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
                    home_team: { id: 8, name: "Liverpool", logo: "🔴", country: "England" },
                    away_team: { id: 7, name: "Manchester City", logo: "🔵", country: "England" },
                    status: "SCHEDULED",
                    date: "2025-09-09",
                    time: "16:15",
                    score: { home: 0, away: 0 }
                }
            ],
            completed_matches: [
                {
                    id: 40,
                    competition: { id: 1, name: "Ligue 1", country: "France", logo: "🇫🇷" },
                    home_team: { id: 1, name: "Paris Saint-Germain", logo: "🔴🔵", country: "France" },
                    away_team: { id: 4, name: "Lyon", logo: "🔵⚪", country: "France" },
                    status: "FINISHED",
                    date: "2025-09-03",
                    time: "20:45",
                    score: { home: 4, away: 1 }
                },
                {
                    id: 41,
                    competition: { id: 2, name: "La Liga", country: "Spain", logo: "🇪🇸" },
                    home_team: { id: 6, name: "FC Barcelona", logo: "🔴🔵", country: "Spain" },
                    away_team: { id: 10, name: "AC Milan", logo: "🔴⚫", country: "Italy" },
                    status: "FINISHED",
                    date: "2025-09-02",
                    time: "21:00",
                    score: { home: 2, away: 0 }
                },
                {
                    id: 42,
                    competition: { id: 3, name: "Premier League", country: "England", logo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
                    home_team: { id: 7, name: "Manchester City", logo: "🔵", country: "England" },
                    away_team: { id: 9, name: "Bayern Munich", logo: "🔴", country: "Germany" },
                    status: "FINISHED",
                    date: "2025-09-01",
                    time: "19:30",
                    score: { home: 1, away: 3 }
                }
            ],
            teams: [
                { id: 1, name: "Paris Saint-Germain", logo: "🔴🔵", country: "France" },
                { id: 2, name: "Olympique de Marseille", logo: "⚪🔵", country: "France" },
                { id: 3, name: "AS Monaco", logo: "🔴⚪", country: "France" },
                { id: 4, name: "Lyon", logo: "🔵⚪", country: "France" },
                { id: 5, name: "Real Madrid", logo: "⚪", country: "Spain" },
                { id: 6, name: "FC Barcelona", logo: "🔴🔵", country: "Spain" },
                { id: 7, name: "Manchester City", logo: "🔵", country: "England" },
                { id: 8, name: "Liverpool", logo: "🔴", country: "England" },
                { id: 9, name: "Bayern Munich", logo: "🔴", country: "Germany" },
                { id: 10, name: "AC Milan", logo: "🔴⚫", country: "Italy" }
            ]
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderCurrentTab();
        this.startLiveUpdates();
    }

    setupEventListeners() {
        // Navigation tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const tabId = e.currentTarget.dataset.tab;
                this.switchTab(tabId);
            });
        });
    }

    switchTab(tabId) {
        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeTabBtn = document.querySelector(`[data-tab="${tabId}"]`);
        if (activeTabBtn) {
            activeTabBtn.classList.add('active');
        }

        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        const activeTabContent = document.getElementById(`${tabId}-tab`);
        if (activeTabContent) {
            activeTabContent.classList.add('active');
        }

        this.currentTab = tabId;
        this.renderCurrentTab();
    }

    renderCurrentTab() {
        switch(this.currentTab) {
            case 'live':
                this.renderLiveMatches();
                break;
            case 'upcoming':
                this.renderUpcomingMatches();
                break;
            case 'results':
                this.renderCompletedMatches();
                break;
            case 'teams':
                this.renderTeams();
                break;
        }
    }

    renderLiveMatches() {
        const container = document.getElementById('live-matches');
        if (!container) return;
        
        const matches = this.data.live_matches;

        if (matches.length === 0) {
            container.innerHTML = this.renderEmptyState('⚽', 'Aucun match en direct', 'Revenez plus tard pour voir les matches live');
            return;
        }

        container.innerHTML = matches.map(match => this.renderMatchCard(match)).join('');
    }

    renderUpcomingMatches() {
        const container = document.getElementById('upcoming-matches');
        if (!container) return;
        
        const matches = this.data.upcoming_matches;

        if (matches.length === 0) {
            container.innerHTML = this.renderEmptyState('📅', 'Aucun match programmé', 'Les prochains matches apparaîtront ici');
            return;
        }

        container.innerHTML = matches.map(match => this.renderMatchCard(match)).join('');
    }

    renderCompletedMatches() {
        const container = document.getElementById('completed-matches');
        if (!container) return;
        
        const matches = this.data.completed_matches;

        if (matches.length === 0) {
            container.innerHTML = this.renderEmptyState('📊', 'Aucun résultat', 'Les résultats récents apparaîtront ici');
            return;
        }

        container.innerHTML = matches.map(match => this.renderMatchCard(match)).join('');
    }

    renderTeams() {
        const container = document.getElementById('teams-list');
        if (!container) return;
        
        const teams = this.data.teams;

        if (teams.length === 0) {
            container.innerHTML = this.renderEmptyState('👥', 'Aucune équipe', 'Les équipes apparaîtront ici');
            return;
        }

        container.innerHTML = teams.map(team => this.renderTeamCard(team)).join('');
    }

    renderMatchCard(match) {
        const statusClass = this.getStatusClass(match.status);
        const statusText = this.getStatusText(match.status);
        const matchInfo = this.getMatchInfo(match);
        const scoreDisplay = this.getScoreDisplay(match);

        return `
            <div class="match-card">
                <div class="match-header">
                    <div class="competition-info">
                        <span class="competition-logo">${match.competition.logo}</span>
                        <span>${match.competition.name}</span>
                    </div>
                    <div class="match-status ${statusClass}">
                        ${statusText}
                    </div>
                </div>
                
                <div class="match-teams">
                    <div class="team home">
                        <div class="team-logo">${match.home_team.logo}</div>
                        <div class="team-name">${match.home_team.name}</div>
                    </div>
                    
                    <div class="match-score">
                        ${scoreDisplay}
                    </div>
                    
                    <div class="team away">
                        <div class="team-name">${match.away_team.name}</div>
                        <div class="team-logo">${match.away_team.logo}</div>
                    </div>
                </div>
                
                <div class="match-info">
                    <div class="match-time">${this.formatDate(match.date)} à ${match.time}</div>
                    ${matchInfo}
                </div>
            </div>
        `;
    }

    renderTeamCard(team) {
        return `
            <div class="team-card">
                <div class="team-logo">${team.logo}</div>
                <div class="team-details">
                    <div class="team-name">${team.name}</div>
                    <div class="team-country">${team.country}</div>
                </div>
            </div>
        `;
    }

    renderEmptyState(icon, title, subtitle) {
        return `
            <div class="empty-state">
                <div class="empty-icon">${icon}</div>
                <div class="empty-text">${title}</div>
                <div class="empty-subtext">${subtitle}</div>
            </div>
        `;
    }

    getStatusClass(status) {
        switch(status) {
            case 'LIVE': return 'status-live';
            case 'SCHEDULED': return 'status-scheduled';
            case 'FINISHED': return 'status-finished';
            default: return 'status-scheduled';
        }
    }

    getStatusText(status) {
        switch(status) {
            case 'LIVE': return 'EN DIRECT';
            case 'SCHEDULED': return 'PROGRAMMÉ';
            case 'FINISHED': return 'TERMINÉ';
            default: return 'PROGRAMMÉ';
        }
    }

    getScoreDisplay(match) {
        if (match.status === 'SCHEDULED') {
            return `
                <span>-</span>
                <span class="score-separator">-</span>
                <span>-</span>
            `;
        }
        return `
            <span>${match.score.home}</span>
            <span class="score-separator">-</span>
            <span>${match.score.away}</span>
        `;
    }

    getMatchInfo(match) {
        if (match.status === 'LIVE' && match.minute) {
            return `<div class="match-minute">${match.minute}'</div>`;
        }
        return '';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const options = { 
            weekday: 'short', 
            day: 'numeric', 
            month: 'short' 
        };
        return date.toLocaleDateString('fr-FR', options);
    }

    // Simulation de mise à jour en temps réel
    startLiveUpdates() {
        this.updateInterval = setInterval(() => {
            this.updateLiveMatches();
        }, 30000); // Mise à jour toutes les 30 secondes
    }

    updateLiveMatches() {
        this.data.live_matches.forEach(match => {
            if (match.status === 'LIVE') {
                // Simulation de l'évolution de la minute
                if (match.minute < 90) {
                    match.minute += Math.floor(Math.random() * 3) + 1;
                }
                
                // Simulation de changement de score (rare)
                if (Math.random() < 0.1) { // 10% de chance
                    if (Math.random() < 0.5) {
                        match.score.home++;
                    } else {
                        match.score.away++;
                    }
                }
                
                // Finir le match après 90+ minutes
                if (match.minute >= 93) {
                    match.status = 'FINISHED';
                    match.minute = null;
                    // Déplacer vers les résultats
                    this.data.completed_matches.unshift(match);
                    this.data.live_matches = this.data.live_matches.filter(m => m.id !== match.id);
                }
            }
        });

        // Rafraîchir l'affichage si on est sur l'onglet live
        if (this.currentTab === 'live') {
            this.renderLiveMatches();
        }
    }

    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }
}

// Initialiser l'application quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    window.footLiveApp = new FootLiveApp();
});

// Nettoyer les intervalles quand la page se ferme
window.addEventListener('beforeunload', () => {
    if (window.footLiveApp) {
        window.footLiveApp.destroy();
    }
});