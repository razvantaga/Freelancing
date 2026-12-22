import Modal from '@/components/common/admin/Modal';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Icon from '@/components/UI/Icon';
import CustomerCard from './CustomerCard';
import OrderItems from './OrderItems';
import OrderPersonalization from './OrderPersonalization';
import OrderTimeline from './OrderTimeline';
import PaymentSummary from './PaymentSummary';

const secondaryButtonClass =
    'inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';
const primaryButtonClass =
    'inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';

// Create / edit order dialog. order is null when creating a new order.
// The actions are not wired to the backend yet.
export default function OrderModal({ isOpen, order, onClose }) {
    const isEditing = Boolean(order);

    return (
        <Modal
            id="orderModal"
            isOpen={isOpen}
            onClose={onClose}
            title={isEditing ? 'Order #' + order.id : 'Create order'}
            widthClassName="max-w-6xl"
            footer={
                <>
                    <button
                        type="button"
                        className={secondaryButtonClass}
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    {isEditing ? (
                        <>
                            <button
                                type="button"
                                className={secondaryButtonClass}
                            >
                                <Icon name="printer" size={16} /> Print invoice
                            </button>
                            <button
                                type="button"
                                className={primaryButtonClass}
                            >
                                <Icon name="truck" size={16} /> Mark as shipped
                            </button>
                        </>
                    ) : (
                        <button type="button" className={primaryButtonClass}>
                            <Icon name="plus" size={16} /> Create order
                        </button>
                    )}
                </>
            }
        >
            {isEditing && (
                <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-brand-muted">
                    <StatusBadge status={order.status} />
                    <span>Placed on {order.date}</span>
                </div>
            )}

            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                    <OrderItems order={order} />
                    {/* Designs and history only exist for placed orders. */}
                    {isEditing && <OrderPersonalization />}
                    {isEditing && <OrderTimeline />}
                </div>
                <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                    <CustomerCard order={order} />
                    <PaymentSummary order={order} />
                </div>
            </div>
        </Modal>
    );
}
