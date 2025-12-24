import { Circle, CircleMember } from '../types';

export interface AlgorithmResult {
  memberId: string;
  payoutOrder: number;
  score?: number;
  reason?: string;
}

export class PayoutAlgorithms {
  /**
   * Sequential Algorithm - Members receive payouts in order they joined
   */
  static sequential(circle: Circle, members: CircleMember[]): AlgorithmResult[] {
    return members
      .filter(member => member.status === 'active' && !member.receivedPayout)
      .sort((a, b) => new Date(a.joinedAt).getTime() - new Date(b.joinedAt).getTime())
      .map((member, index) => ({
        memberId: member.userId,
        payoutOrder: index + 1,
        reason: 'Joined order'
      }));
  }

  /**
   * Random Algorithm - Random selection weighted by contribution history
   */
  static random(circle: Circle, members: CircleMember[]): AlgorithmResult[] {
    const eligibleMembers = members.filter(
      member => member.status === 'active' && !member.receivedPayout
    );

    // Shuffle array using Fisher-Yates algorithm
    const shuffled = [...eligibleMembers];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.map((member, index) => ({
      memberId: member.userId,
      payoutOrder: index + 1,
      reason: 'Random selection'
    }));
  }

  /**
   * Credit Score Algorithm - Based on reliability and contribution history
   */
  static creditScore(circle: Circle, members: CircleMember[]): AlgorithmResult[] {
    const eligibleMembers = members.filter(
      member => member.status === 'active' && !member.receivedPayout
    );

    // Calculate composite score
    const scoredMembers = eligibleMembers.map(member => {
      const reliabilityWeight = 0.4;
      const contributionWeight = 0.3;
      const timeWeight = 0.3;

      const reliabilityScore = member.reliabilityScore / 100;
      const contributionScore = Math.min(member.totalContributed / circle.monthlyContribution, 1);
      const timeScore = this.calculateTimeScore(member.joinedAt);

      const compositeScore = 
        reliabilityScore * reliabilityWeight +
        contributionScore * contributionWeight +
        timeScore * timeWeight;

      return {
        member,
        score: compositeScore
      };
    });

    // Sort by score (highest first)
    scoredMembers.sort((a, b) => b.score - a.score);

    return scoredMembers.map((scored, index) => ({
      memberId: scored.member.userId,
      payoutOrder: index + 1,
      score: Math.round(scored.score * 100),
      reason: `Credit Score: ${Math.round(scored.score * 100)}%`
    }));
  }

  /**
   * Lottery Algorithm - Weighted lottery based on contributions and reliability
   */
  static lottery(circle: Circle, members: CircleMember[]): AlgorithmResult[] {
    const eligibleMembers = members.filter(
      member => member.status === 'active' && !member.receivedPayout
    );

    if (eligibleMembers.length === 0) return [];

    // Calculate weights for lottery
    const weightedMembers = eligibleMembers.map(member => {
      const baseWeight = 1;
      const reliabilityBonus = member.reliabilityScore / 100;
      const contributionBonus = member.totalContributed / (circle.monthlyContribution * circle.currentRound);
      
      return {
        member,
        weight: baseWeight + reliabilityBonus + contributionBonus
      };
    });

    // Conduct weighted lottery for each position
    const results: AlgorithmResult[] = [];
    const remainingMembers = [...weightedMembers];

    for (let position = 1; position <= remainingMembers.length; position++) {
      const totalWeight = remainingMembers.reduce((sum, wm) => sum + wm.weight, 0);
      const random = Math.random() * totalWeight;
      
      let currentWeight = 0;
      let selectedIndex = 0;
      
      for (let i = 0; i < remainingMembers.length; i++) {
        currentWeight += remainingMembers[i].weight;
        if (random <= currentWeight) {
          selectedIndex = i;
          break;
        }
      }

      const selected = remainingMembers[selectedIndex];
      results.push({
        memberId: selected.member.userId,
        payoutOrder: position,
        score: Math.round(selected.weight * 100),
        reason: `Lottery (Weight: ${Math.round(selected.weight * 100)})`
      });

      // Remove selected member from remaining pool
      remainingMembers.splice(selectedIndex, 1);
    }

    return results;
  }

  /**
   * Need-Based Algorithm - Prioritizes members with urgent financial needs
   */
  static needBased(circle: Circle, members: CircleMember[]): AlgorithmResult[] {
    // This would integrate with external credit/financial data
    // For demo purposes, using a simplified version
    return this.creditScore(circle, members);
  }

  /**
   * Hybrid Algorithm - Combines multiple algorithms
   */
  static hybrid(circle: Circle, members: CircleMember[]): AlgorithmResult[] {
    const sequential = this.sequential(circle, members);
    const creditScore = this.creditScore(circle, members);
    const random = this.random(circle, members);

    // Combine scores with weights
    const memberScores = new Map<string, number>();
    
    sequential.forEach((result, index) => {
      const score = (sequential.length - index) / sequential.length;
      memberScores.set(result.memberId, (memberScores.get(result.memberId) || 0) + score * 0.3);
    });

    creditScore.forEach((result) => {
      const score = (result.score || 0) / 100;
      memberScores.set(result.memberId, (memberScores.get(result.memberId) || 0) + score * 0.5);
    });

    random.forEach((result, index) => {
      const score = (random.length - index) / random.length;
      memberScores.set(result.memberId, (memberScores.get(result.memberId) || 0) + score * 0.2);
    });

    // Sort by combined score
    const sortedMembers = Array.from(memberScores.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([memberId, score], index) => ({
        memberId,
        payoutOrder: index + 1,
        score: Math.round(score * 100),
        reason: `Hybrid Score: ${Math.round(score * 100)}%`
      }));

    return sortedMembers;
  }

  /**
   * Calculate time-based score (longer membership = higher score)
   */
  private static calculateTimeScore(joinedAt: string): number {
    const joinDate = new Date(joinedAt);
    const now = new Date();
    const daysDiff = (now.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24);
    
    // Cap at 1 year (365 days)
    return Math.min(daysDiff / 365, 1);
  }

  /**
   * Get algorithm by name
   */
  static getAlgorithm(name: string) {
    const algorithms = {
      sequential: this.sequential,
      random: this.random,
      creditScore: this.creditScore,
      lottery: this.lottery,
      needBased: this.needBased,
      hybrid: this.hybrid,
    };

    return algorithms[name as keyof typeof algorithms];
  }

  /**
   * Get available algorithms with descriptions
   */
  static getAvailableAlgorithms() {
    return [
      {
        name: 'sequential',
        title: 'First Come, First Served',
        description: 'Members receive payouts in the order they joined the circle',
        icon: 'list',
        recommended: false,
      },
      {
        name: 'random',
        title: 'Random Selection',
        description: 'Fair random selection for each payout round',
        icon: 'shuffle',
        recommended: false,
      },
      {
        name: 'creditScore',
        title: 'Credit Score Based',
        description: 'Prioritizes members with higher reliability scores',
        icon: 'trending-up',
        recommended: true,
      },
      {
        name: 'lottery',
        title: 'Weighted Lottery',
        description: 'Lottery system weighted by contributions and reliability',
        icon: 'award',
        recommended: false,
      },
      {
        name: 'needBased',
        title: 'Need-Based Priority',
        description: 'Prioritizes members with urgent financial needs',
        icon: 'heart',
        recommended: false,
      },
      {
        name: 'hybrid',
        title: 'Smart Hybrid',
        description: 'Combines multiple algorithms for optimal fairness',
        icon: 'zap',
        recommended: true,
      },
    ];
  }
}

// Validation utilities
export class AlgorithmValidation {
  /**
   * Validate algorithm configuration
   */
  static validateConfiguration(circle: Circle): string[] {
    const errors: string[] = [];

    if (circle.members.length < 2) {
      errors.push('Circle must have at least 2 members');
    }

    if (circle.monthlyContribution <= 0) {
      errors.push('Monthly contribution must be greater than 0');
    }

    if (circle.totalRounds !== circle.members.length) {
      errors.push('Total rounds must equal number of members');
    }

    const activeMembers = circle.members.filter(m => m.status === 'active');
    if (activeMembers.length !== circle.members.length) {
      errors.push('All members must be active for algorithm calculation');
    }

    return errors;
  }

  /**
   * Validate algorithm result
   */
  static validateResult(result: AlgorithmResult[], members: CircleMember[]): string[] {
    const errors: string[] = [];

    if (result.length !== members.filter(m => m.status === 'active').length) {
      errors.push('Result must include all active members');
    }

    const orders = result.map(r => r.payoutOrder);
    const uniqueOrders = new Set(orders);
    if (uniqueOrders.size !== orders.length) {
      errors.push('Payout orders must be unique');
    }

    const expectedOrders = Array.from({ length: result.length }, (_, i) => i + 1);
    const sortedOrders = orders.sort((a, b) => a - b);
    if (JSON.stringify(sortedOrders) !== JSON.stringify(expectedOrders)) {
      errors.push('Payout orders must be sequential starting from 1');
    }

    return errors;
  }
}