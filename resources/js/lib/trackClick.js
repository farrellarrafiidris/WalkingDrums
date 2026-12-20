import axios from 'axios';

/**
 * Fires a lightweight click tracking request to POST /track-click
 * without blocking the user's outbound navigation to WhatsApp / GoFood / GrabFood.
 */
export function trackOutboundClick({ actionType, branchId = null }) {
    try {
        axios
            .post('/track-click', {
                action_type: actionType,
                branch_id: branchId,
            })
            .catch(() => {
                // Silent fail — never interrupt user conversion flow
            });
    } catch {
        // Ignore
    }
}
