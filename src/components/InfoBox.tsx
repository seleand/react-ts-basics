import type {ReactNode} from "react";

type HintBoxPropsType = {
    mode: 'hint';
    children: ReactNode;
};

type WarningBoxPropsType = {
    mode: 'warning';
    severity: 'low' | 'medium' | 'high';
    children: ReactNode;
};

export default function InfoBox(props: HintBoxPropsType | WarningBoxPropsType) {
    const { mode, children } = props;
    
    if (mode === 'hint') {
        return (
            <aside className="infobox infobox-hint">
                <p>{children}</p>
            </aside>
        );
    }
    const {severity} = props;
    return (
        <aside className={`infobox infobox-warning warning--${severity}`}>
            <h2>Warning</h2>
            <p>{children}</p>
        </aside>
    );
}