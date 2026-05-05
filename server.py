from flask import Flask, request, jsonify, render_template
from app import CompilerEngine
import traceback

app = Flask(__name__)
compiler = CompilerEngine()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/compile', methods=['POST'])
def compile_code():
    data = request.get_json()
    if not data or 'code' not in data:
        return jsonify({'error': 'No code provided'}), 400
        
    code = data['code']
    
    try:
        # 1. Language Detection
        language = compiler.detect_language(code)
        
        # 2. Lexical Analysis
        tokens, lex_errors = compiler.lexical_analysis(code)
        
        # 3. Syntax Analysis
        asts, syn_errors = compiler.syntax_analysis(tokens)
        
        # 4. Semantic Analysis
        sem_warnings, sem_errors = compiler.semantic_analysis(asts)
        
        # 5. TAC Generation
        tac = compiler.generate_tac(asts)
        
        # 6. TAC Optimization
        optimized_tac, folded, removed = compiler.optimize_tac(tac)
        
        # 7. Assembly Generation
        assembly = compiler.generate_assembly(optimized_tac)
        
        # Combine all errors and warnings
        all_errors = lex_errors + syn_errors + sem_errors
        all_warnings = sem_warnings
        
        return jsonify({
            'language': language,
            'tokens': tokens,
            'asts': asts,
            'errors': all_errors,
            'warnings': all_warnings,
            'tac': tac,
            'optimized_tac': optimized_tac,
            'optimization_stats': {
                'folded': folded,
                'removed': removed
            },
            'assembly': assembly
        })
        
    except Exception as e:
        return jsonify({'error': f"Internal compiler error: {str(e)}", 'traceback': traceback.format_exc()}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5055)
